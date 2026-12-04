# -*- coding: utf-8 -*-
"""
Fallback / High-Quota (500/day) Gmail SMTP Dispatcher for Exam Attendance PDFs.
Reads Compiled_Attendance in Google Sheet 1djC6g2-HatNECtDz_xVfCB5KSWUrO89PR_tzQTIPrrc,
finds any rows where Email_Status failed with Apps Script quota limit or 'Pending SMTP',
downloads the PDF from Google Drive (PDF_Link), emails it via Gmail SMTP (censusbhinai@gmail.com),
and updates Email_Status in Compiled_Attendance.
"""
import csv
import io
import os
import re
import sys
import json
import smtplib
import urllib.request
import urllib.parse
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.application import MIMEApplication
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request
from googleapiclient.discovery import build
from googleapiclient.http import MediaIoBaseDownload

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOKEN_FILE = os.path.join(BASE_DIR, 'token_census_forms.json')
SENT_LOG_FILE = os.path.join(BASE_DIR, 'data', 'smtp_sent_log.json')
SHEET_ID = '1djC6g2-HatNECtDz_xVfCB5KSWUrO89PR_tzQTIPrrc'


def get_smtp_accounts():
    """Return list of (user, app_password) from env and cbeo_notification_config.json."""
    accounts = []
    env_u = os.environ.get('EMAIL_USER')
    env_p = os.environ.get('EMAIL_PASS')
    if env_u and env_p:
        accounts.append((env_u.strip(), env_p.replace(' ', '').strip()))
    cfg_path = os.path.join(BASE_DIR, 'cbeo_notification_config.json')
    if os.path.exists(cfg_path):
        try:
            cfg = json.load(open(cfg_path, 'r', encoding='utf-8'))
            for acc in cfg.get('EMAIL_ACCOUNTS', []):
                u = (acc.get('user') or '').strip()
                p = (acc.get('pass') or '').replace(' ', '').strip()
                if u and p and (u, p) not in accounts:
                    accounts.append((u, p))
            cu = (cfg.get('EMAIL_USER') or '').strip()
            cp = (cfg.get('EMAIL_PASS') or '').replace(' ', '').strip()
            if cu and cp and (cu, cp) not in accounts:
                accounts.append((cu, cp))
        except Exception:
            pass
    return accounts


def try_get_google_services():
    """Try OAuth credentials; return (sheets, drive) or (None, None) when token is expired."""
    try:
        env_tok = os.environ.get('TOKEN_CENSUS_JSON')
        if env_tok:
            creds = Credentials.from_authorized_user_info(json.loads(env_tok))
        elif os.path.exists(TOKEN_FILE):
            creds = Credentials.from_authorized_user_file(TOKEN_FILE)
        else:
            return None, None
        if creds.expired and creds.refresh_token:
            creds.refresh(Request())
        return build('sheets', 'v4', credentials=creds), build('drive', 'v3', credentials=creds)
    except Exception as e:
        print(f"OAuth unavailable ({e}); using public sheet/Drive download fallback.")
        return None, None


def fetch_compiled_rows(sheets):
    if sheets:
        return sheets.spreadsheets().values().get(
            spreadsheetId=SHEET_ID, range="Compiled_Attendance!A1:P300"
        ).execute().get('values', [])
    url = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv&sheet=" + urllib.parse.quote("Compiled_Attendance")
    data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20).read().decode('utf-8')
    return list(csv.reader(io.StringIO(data)))


def extract_drive_id(url):
    m = re.search(r'/d/([a-zA-Z0-9_-]+)', str(url or ''))
    return m.group(1) if m else ''


def download_pdf_bytes(drive, file_id):
    if drive:
        fh = io.BytesIO()
        request = drive.files().get_media(fileId=file_id)
        downloader = MediaIoBaseDownload(fh, request)
        done = False
        while not done:
            _, done = downloader.next_chunk()
        return fh.getvalue()
    url = f"https://drive.google.com/uc?export=download&id={file_id}"
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=25).read()


def open_smtp_connection(accounts):
    for user, pwd in accounts:
        for mode in ('starttls', 'ssl'):
            try:
                if mode == 'starttls':
                    srv = smtplib.SMTP('smtp.gmail.com', 587, timeout=20)
                    srv.starttls()
                else:
                    srv = smtplib.SMTP_SSL('smtp.gmail.com', 465, timeout=20)
                srv.login(user, pwd)
                print(f"Connected SMTP ({mode}) as: {user}")
                return srv, user
            except Exception as e:
                print(f"SMTP {mode} failed for {user}: {e}")
    return None, None


def main(dry_run=False):
    sheets, drive = try_get_google_services()
    comp = fetch_compiled_rows(sheets)
    if len(comp) < 2:
        print("No rows in Compiled_Attendance.")
        return

    sent_cache = {}
    if os.path.exists(SENT_LOG_FILE):
        try:
            sent_cache = json.load(open(SENT_LOG_FILE, 'r', encoding='utf-8'))
        except Exception:
            sent_cache = {}

    accounts = get_smtp_accounts()
    pending_indices = []
    for i, r in enumerate(comp[1:], 2):
        status = str(r[14]).strip() if len(r) > 14 else ""
        target = str(r[13]).strip() if len(r) > 13 else ""
        pdf_url = str(r[15]).strip() if len(r) > 15 else ""
        school_lbl = str(r[3]).strip() if len(r) > 3 else ""
        exam_date = str(r[6]).strip() if len(r) > 6 else ""
        shift = str(r[7]).strip() if len(r) > 7 else ""
        cache_key = f"{school_lbl}||{exam_date}||{shift}"
        already_done = ("Emailed" in status) or ("Sent" in status) or (cache_key in sent_cache)
        if target and "@" in target and pdf_url and not already_done:
            pending_indices.append((i, r, cache_key))

    print(f"Found {len(pending_indices)} rows needing SMTP PDF email dispatch.")
    if not pending_indices or dry_run:
        for row_num, r, _ in pending_indices[:10]:
            print(f"  [DRY-RUN] Row {row_num}: {r[3]} -> {r[13]} ({r[14] if len(r)>14 else ''})")
        return

    server, smtp_user = open_smtp_connection(accounts)
    if not server:
        print("No working Gmail SMTP account available!")
        return

    sent_count = 0
    for row_num, r, cache_key in pending_indices:
        school_lbl = r[3]
        exam_date = r[6]
        shift = r[7]
        g_reg, g_pres, g_abs = r[8], r[9], r[10]
        target = r[13].replace(" (PEEO)", "").strip()
        pdf_url = r[15]
        file_id = extract_drive_id(pdf_url)
        if not file_id:
            continue

        try:
            pdf_bytes = download_pdf_bytes(drive, file_id)

            msg = MIMEMultipart()
            msg['From'] = smtp_user
            msg['To'] = target
            msg['Subject'] = f"समान परीक्षा उपस्थिति पावती (PDF): {school_lbl} ({exam_date} - {shift})"
            body_text = (
                f"कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)\n\n"
                f"महोदय,\nराज्य स्तरीय समान परीक्षा (अर्द्धवार्षिक 2026-27) के अंतर्गत विद्यालय ({school_lbl}) "
                f"का उपस्थिति पत्रक संलग्न PDF में प्रेषित है।\n\n"
                f"दिनांक: {exam_date} | पारी: {shift}\n"
                f"कुल पंजीकृत: {g_reg}\nकुल उपस्थित: {g_pres}\nकुल अनुपस्थित: {g_abs}\n"
                f"PDF लिंक: {pdf_url}\n\n"
                f"कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय (अजमेर)"
            )
            msg.attach(MIMEText(body_text, 'plain', 'utf-8'))

            att = MIMEApplication(pdf_bytes, _subtype="pdf")
            att.add_header('Content-Disposition', 'attachment', filename=f"{r[4] or 'school'}_{exam_date}_Attendance.pdf")
            msg.attach(att)

            recips = [x.strip() for x in target.split(',') if '@' in x]
            server.sendmail(smtp_user, recips, msg.as_string())

            sent_cache[cache_key] = f"Sent via {smtp_user}"
            if sheets:
                sheets.spreadsheets().values().update(
                    spreadsheetId=SHEET_ID,
                    range=f"Compiled_Attendance!O{row_num}",
                    valueInputOption="RAW",
                    body={"values": [[f"Sent via SMTP ({smtp_user})"]]}
                ).execute()
            sent_count += 1
            print(f"  [SENT] Row {row_num}: {school_lbl} -> {target}")
        except Exception as e:
            print(f"  [ERR] Row {row_num}: {e}")

    os.makedirs(os.path.dirname(SENT_LOG_FILE), exist_ok=True)
    with open(SENT_LOG_FILE, 'w', encoding='utf-8') as f:
        json.dump(sent_cache, f, ensure_ascii=False, indent=2)

    server.quit()
    print(f"Total pending PDFs sent via Gmail SMTP: {sent_count}")

if __name__ == '__main__':
    main(dry_run=('--dry-run' in sys.argv))
