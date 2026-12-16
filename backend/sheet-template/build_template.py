"""Builds an EMPTY copy of the old salg.powermatch.dk applications workbook (structure + styling only,
no applicant data). Run:  python3 build_template.py   (needs: pip install openpyxl)
Output: PowerMatch-Ansoegninger-template.xlsx → upload to Google Drive → Open with Google Sheets."""
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

CYAN = PatternFill('solid', fgColor='FF00FFFF')
ROWS = 1000  # dropdowns apply down to this row

INBOX = ['Status', 'Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)', 'LinkedIn',
         'CV (Supabase path)', 'Kilde', 'Version (A/B/C)', 'Site']
SHORTLIST = ['Status', 'Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)', 'LinkedIn',
             'CV (Supabase path)']
# (name, headers, status column, dropdown options, column widths, font size, header height, filter from col)
TABS = [
    ('Ansøgninger', ['Status', 'Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)',
                     'CV (Supabase path)', 'LinkedIn', 'Erfaring byggeri (år)', 'Kilde'],
     'A', 'Samtale 1,AFVIST,Duplikat,Remote kandidat',
     {'A': 28.2, 'B': 23.5, 'C': 22.9, 'D': 27.4, 'G': 15.8, 'H': 35.8, 'I': 38.0, 'J': 19.0, 'L': 13.5, 'M': 33.5}, 10, None, 'B'),
    ('KBH Salg', SHORTLIST + ['Noter', 'Noter 2'], 'A', 'Samtale 1,Sendt til KC Platform,Afvist',
     {'A': 25.9, 'B': 22.6, 'F': 11.9, 'G': 26.8, 'I': 44.0, 'J': 16.5, 'K': 25.2}, 10, 22.5, None),
    ('Remote Screening', INBOX, 'A', 'Samtale 1,Afvis',
     {'A': 22.8, 'B': 28.2, 'C': 29.9, 'G': 20.1, 'H': 29.8, 'I': 41.0, 'J': 29.1, 'K': 23.9, 'L': 40.5}, 11, None, 'B'),
    ('Remote Salg', INBOX, 'A', 'Samtale 1,Afvis',
     {'A': 22.8, 'B': 24.8, 'C': 20.8, 'D': 21.5, 'E': 25.1, 'G': 23.1, 'H': 24.4, 'I': 27.4, 'J': 18.9, 'K': 19.9, 'L': 22.4}, 11, None, 'B'),
    ('Remote Screening(2)', SHORTLIST + ['Note 1', 'Note 2'], 'A', 'Samtale 1,Sendt til KC Platform,Afvist',
     {'A': 25.9, 'B': 22.6, 'C': 17.4, 'D': 18.8, 'E': 17.0, 'F': 11.9, 'G': 15.4, 'H': 22.6, 'I': 44.1, 'J': 18.0, 'K': 18.4}, 10, 22.5, None),
    ('Remote Salg(2)', SHORTLIST + ['Note 1', 'Note 2'], 'A', 'Samtale 1,Sendt til KC Platform,Afvist',
     {'A': 25.9, 'C': 22.6, 'F': 13.2, 'G': 15.9, 'I': 44.0, 'K': 25.2}, 11, 22.5, None),
    ('Sverige', ['Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)', 'Erfaring byggeri (år)',
                 'LinkedIn', 'CV (Supabase path)', 'Kilde', 'Version (A/B/C)', 'Site', 'Status', 'Communication',
                 'Experience', 'Relevant experience', 'Personality'],
     'M', 'Afventer,Samtale,Afvist,Save',
     {'A': 22.4, 'B': 17.6, 'F': 26.2, 'I': 75.2, 'N': 26.0, 'O': 20.0, 'P': 20.5}, 10, None, 'A'),
]

wb = Workbook(); wb.remove(wb.active)
for name, headers, status_col, options, widths, size, height, filter_from in TABS:
    ws = wb.create_sheet(name)
    ws.append(headers)
    for i, h in enumerate(headers, 1):
        c = ws.cell(1, i)
        # Sverige: the 4 score columns have no cyan in the original
        cyan = not (name == 'Sverige' and i > 12)
        if cyan: c.fill = CYAN
        c.font = Font(name='Arial', size=size, bold=not (name == 'Sverige'), color='FF000000')
        if height: c.alignment = Alignment(horizontal='left', vertical='center' if size == 11 else 'bottom')
    if height: ws.row_dimensions[1].height = height
    for col, w in widths.items(): ws.column_dimensions[col].width = w
    if name != 'Sverige': ws.freeze_panes = 'A2'
    if filter_from: ws.auto_filter.ref = f'{filter_from}1:{get_column_letter(len(headers))}{ROWS}'
    dv = DataValidation(type='list', formula1=f'"{options}"', allow_blank=True)
    dv.add(f'{status_col}2:{status_col}{ROWS}'); ws.add_data_validation(dv)
    if name == 'Sverige':
        sc = DataValidation(type='list', formula1='"1,2,3,4,5,6,7,8,9,10"', allow_blank=True)
        sc.add(f'N2:Q{ROWS}'); ws.add_data_validation(sc)
wb.save('PowerMatch-Ansoegninger-template.xlsx')
print('saved PowerMatch-Ansoegninger-template.xlsx with tabs:', [t[0] for t in TABS])
