# Cover Letter Generator - Windows Standalone App

A user-friendly desktop application to generate customized cover letters from a template. Simply fill in the form fields and generate professional cover letters with a single click.

---

## Features

✓ **Easy-to-use GUI** - No technical knowledge required
✓ **Template-based** - Use any .docx template file
✓ **Batch Generation** - Generate multiple cover letters for different colleges
✓ **Auto-date** - Current date is populated automatically
✓ **Multi-line Text** - Support for institutional values/focus with multiple lines
✓ **File Management** - Select custom template and output directories
✓ **Progress Indicator** - Visual feedback during generation
✓ **Success Notifications** - Automatic alerts and file opening options

---

## System Requirements

- **Windows 7, 8, 10, or 11** (64-bit recommended)
- **No Python installation required** (if using pre-built executable)
- **~50 MB disk space** for the executable

---

## Installation & Setup

### Option 1: Use Pre-Built Executable (Recommended)

1. **Download** the executable file: `CoverLetterGenerator.exe`
2. **Place it anywhere** on your computer (Desktop, Documents folder, etc.)
3. **Double-click** to run
4. **No installation required** - it's completely portable!

### Option 2: Build Your Own Executable (Advanced)

#### Prerequisites:
- Python 3.8 or higher installed on your system
- Git (optional, for version control)

#### Steps:

1. **Download the source files:**
   - `cover_letter_generator.py`
   - `build_windows.bat`
   - `Assistant_Professor_Cover_Letter_Template.docx`

2. **Place all files in the same folder** (e.g., `C:\CoverLetterApp\`)

3. **Run the build script:**
   - Double-click `build_windows.bat`
   - Wait for the process to complete (~2-5 minutes)
   - The executable will be created in the `dist` folder

4. **Locate your executable:**
   - Navigate to `dist` folder
   - Copy `CoverLetterGenerator.exe` anywhere you want
   - Create a desktop shortcut (right-click → Send to → Desktop)

---

## How to Use

### Step 1: Launch the Application
- Double-click `CoverLetterGenerator.exe`
- The GUI window will open

### Step 2: Select Template File
- Click **"Select Template"** button
- Navigate to and select your cover letter template (.docx file)
- Confirm: You should see a checkmark (✓) next to the template name

### Step 3: Select Output Folder (Optional)
- Click **"Output Folder"** button
- Choose where you want generated cover letters saved
- Default: Your Documents folder

### Step 4: Fill in the Form Fields
Complete the following fields:

| Field | Example |
|-------|---------|
| **Date** | May 15, 2026 (auto-populated) |
| **College/University Name** | Delhi Institute of Technology |
| **Department Name** | Department of Computer Science |
| **College Address** | Plot No. 123, Sector 45 |
| **City, State** | Delhi, Delhi |
| **Institutional Values/Focus** | Innovation-driven research, industry collaboration, and student-centric education |
| **LinkedIn URL** | https://linkedin.com/in/yourprofile |
| **GitHub URL** | https://github.com/yourprofile |

### Step 5: Generate Cover Letter
- Click **"Generate Cover Letter"** button
- Wait for the progress bar to complete
- A success message will appear with the file location
- **Optionally open** the generated file automatically

### Step 6: Customize for Multiple Applications
- Modify the fields as needed
- Click **"Reset"** to clear fields and start fresh
- Click **"Generate Cover Letter"** again
- Repeat for each college/university

---

## Generated Files

**Naming Convention:**
```
CoverLetter_[CollegeName]_[Timestamp].docx
```

**Example:**
```
CoverLetter_Delhi_Institute_of_Technology_20260515_143022.docx
```

**Location:** Saved in the selected output directory (default: Documents folder)

---

## Troubleshooting

### "Template file not found"
- Ensure the template file exists and is not moved after selection
- Re-select the template file and try again

### "College/University Name and Department Name are required"
- Fill in both mandatory fields before generating
- Ensure fields are not empty

### Application crashes or freezes
- Check if Python and required libraries are properly installed (if building from source)
- Ensure your .docx template file is not corrupted
- Try opening the template in Microsoft Word first to verify it's valid

### Placeholders not replaced in generated document
- Check that placeholder text in template matches exactly:
  - `[DATE]`
  - `[COLLEGE/UNIVERSITY NAME]`
  - `[DEPARTMENT NAME]`
  - `[COLLEGE ADDRESS]`
  - `[CITY, STATE]`
  - `[INSERT INSTITUTIONAL VALUES/FOCUS]`
  - `[YOUR_LINKEDIN_URL]`
  - `[YOUR_GITHUB_URL]`

### Output file opens with corruption warning
- The file is likely fine; just click "Recover"
- If issue persists, ensure your template file is valid

---

## Advanced: Modifying the Source Code

### To customize the application:

1. **Edit the Python file** (`cover_letter_generator.py`) with any text editor
2. **Modify fields:**
   - Change field labels in the `field_info` list (around line 95)
   - Add/remove fields by modifying both `field_info` and `placeholders` dictionaries

3. **Rebuild the executable:**
   - Run `build_windows.bat` again
   - New executable will be created in `dist` folder

### Example: Adding a new field

```python
# In field_info list, add:
("phone_number", "Phone Number"),

# In placeholders dictionary, add:
"[YOUR_PHONE]": self.get_field_value("phone_number"),
```

---

## Tips & Best Practices

1. **Template Management:**
   - Keep your template file in an accessible location
   - Make a backup copy before making modifications

2. **Batch Generation:**
   - Generate letters for multiple colleges efficiently
   - Reset form for each new college to avoid mistakes

3. **Document Review:**
   - Always review generated documents for any formatting issues
   - Check that all placeholders were replaced correctly

4. **File Organization:**
   - Create a separate folder for generated cover letters
   - Use output folder selection to organize by date or college

5. **Sharing:**
   - The standalone executable can be shared with others
   - No dependencies or installations required on recipient's machine

---

## Technical Details

### Dependencies
- **python-docx** - Manipulates .docx Word documents
- **tkinter** - GUI framework (included with Python)

### Architecture
- **Single-threaded UI** with background processing
- **Non-blocking generation** - Application remains responsive
- **Error handling** - Comprehensive error messages

### Performance
- **Generation time:** 1-3 seconds per document
- **Memory usage:** ~50-100 MB
- **Disk space:** ~50 MB (executable only)

---

## File Descriptions

| File | Purpose |
|------|---------|
| `CoverLetterGenerator.exe` | Main executable (pre-built or created) |
| `cover_letter_generator.py` | Python source code |
| `build_windows.bat` | Batch script to build executable |
| `cover_letter_generator.spec` | PyInstaller configuration |
| `Assistant_Professor_Cover_Letter_Template.docx` | Template document |

---

## License & Support

**Created for:** Academic job applications (Assistant Professor positions)

**Support:** 
- For issues, check the Troubleshooting section above
- For source code modifications, refer to the Advanced section
- For template issues, verify the .docx file is valid

---

## Version History

**v1.0** (May 2026)
- Initial release
- Support for all placeholder fields
- Windows standalone executable
- GUI-based customization

---

## Disclaimer

This application is provided as-is for generating customized cover letters. Users are responsible for:
- Verifying all generated content for accuracy
- Ensuring compliance with application requirements
- Customizing content appropriately for each institution
- Maintaining backups of template files

---

## Credits

- **Developer:** Saransh Kushwaha
- **Technology Stack:** Python, Tkinter, python-docx, PyInstaller
- **Created:** May 2026

---

**Ready to generate your cover letters? Happy applying!** 🎓
