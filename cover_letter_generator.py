import tkinter as tk
from tkinter import ttk, filedialog, messagebox
from docx import Document
from docx.shared import Pt, RGBColor
import os
from datetime import datetime
import threading

class CoverLetterGenerator:
    def __init__(self, root):
        self.root = root
        self.root.title("Cover Letter Generator")
        self.root.geometry("700x900")
        self.root.resizable(True, True)
        
        # Set style
        style = ttk.Style()
        style.theme_use('clam')
        
        # Template path
        self.template_path = None
        self.output_dir = os.path.expanduser("~/Documents")
        
        # Main frame
        main_frame = ttk.Frame(root, padding="15")
        main_frame.pack(fill=tk.BOTH, expand=True)
        
        # Title
        title = ttk.Label(main_frame, text="Cover Letter Generator", font=("Arial", 16, "bold"))
        title.pack(pady=(0, 20))
        
        # File selection frame
        file_frame = ttk.LabelFrame(main_frame, text="File Selection", padding="10")
        file_frame.pack(fill=tk.X, pady=(0, 15))
        
        ttk.Button(file_frame, text="Select Template", command=self.select_template).pack(side=tk.LEFT, padx=5)
        self.template_label = ttk.Label(file_frame, text="No template selected", foreground="gray")
        self.template_label.pack(side=tk.LEFT, padx=5, fill=tk.X, expand=True)
        
        ttk.Button(file_frame, text="Output Folder", command=self.select_output_dir).pack(side=tk.LEFT, padx=5)
        self.output_label = ttk.Label(file_frame, text=self.output_dir, foreground="gray", wraplength=300)
        self.output_label.pack(side=tk.LEFT, padx=5)
        
        # Scrollable frame for form fields
        canvas_frame = ttk.Frame(main_frame)
        canvas_frame.pack(fill=tk.BOTH, expand=True, pady=(0, 15))
        
        canvas = tk.Canvas(canvas_frame, highlightthickness=0)
        scrollbar = ttk.Scrollbar(canvas_frame, orient="vertical", command=canvas.yview)
        scrollable_frame = ttk.Frame(canvas)
        
        scrollable_frame.bind(
            "<Configure>",
            lambda e: canvas.configure(scrollregion=canvas.bbox("all"))
        )
        
        canvas.create_window((0, 0), window=scrollable_frame, anchor="nw")
        canvas.configure(yscrollcommand=scrollbar.set)
        
        # Bind mouse wheel to canvas
        canvas.bind_all("<MouseWheel>", self._on_mousewheel)
        
        # Form fields
        form_frame = ttk.LabelFrame(scrollable_frame, text="Customize Content", padding="15")
        form_frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        self.fields = {}
        
        # Define all fields with descriptions
        field_info = [
            ("date", "Date (e.g., May 15, 2026)"),
            ("college_name", "College/University Name"),
            ("department_name", "Department Name"),
            ("college_address", "College Address"),
            ("city_state", "City, State"),
            ("institutional_values", "Institutional Values/Focus (2-3 lines)"),
            ("linkedin_url", "LinkedIn URL"),
            ("github_url", "GitHub URL"),
        ]
        
        for field_key, field_label in field_info:
            ttk.Label(form_frame, text=field_label, font=("Arial", 10, "bold")).pack(anchor=tk.W, pady=(10, 2))
            
            if field_key == "institutional_values":
                # Text widget for multi-line input
                text_widget = tk.Text(form_frame, height=3, width=50, wrap=tk.WORD)
                text_widget.pack(fill=tk.X, pady=(0, 10), ipady=5)
                self.fields[field_key] = text_widget
            else:
                # Entry widget for single-line input
                entry = ttk.Entry(form_frame, width=50)
                entry.pack(fill=tk.X, pady=(0, 10), ipady=5)
                
                # Set default values
                if field_key == "date":
                    entry.insert(0, datetime.now().strftime("%B %d, %Y"))
                
                self.fields[field_key] = entry
        
        canvas.pack(side="left", fill="both", expand=True)
        scrollbar.pack(side="right", fill="y")
        
        # Button frame
        button_frame = ttk.Frame(main_frame)
        button_frame.pack(fill=tk.X, pady=(10, 0))
        
        ttk.Button(button_frame, text="Generate Cover Letter", command=self.generate_cover_letter, width=30).pack(side=tk.LEFT, padx=5)
        ttk.Button(button_frame, text="Reset", command=self.reset_fields, width=15).pack(side=tk.LEFT, padx=5)
        
        # Status frame
        self.status_var = tk.StringVar(value="Ready")
        status_label = ttk.Label(main_frame, textvariable=self.status_var, foreground="blue")
        status_label.pack(pady=(10, 0))
        
        # Progress bar
        self.progress = ttk.Progressbar(main_frame, mode='indeterminate')
        self.progress.pack(fill=tk.X, pady=(5, 0))
    
    def _on_mousewheel(self, event):
        """Handle mouse wheel scrolling"""
        pass
    
    def select_template(self):
        """Select template file"""
        file_path = filedialog.askopenfilename(
            title="Select Cover Letter Template",
            filetypes=[("Word Documents", "*.docx"), ("All Files", "*.*")],
            initialdir=os.path.expanduser("~/Documents")
        )
        
        if file_path:
            self.template_path = file_path
            template_name = os.path.basename(file_path)
            self.template_label.config(text=f"✓ {template_name}", foreground="green")
    
    def select_output_dir(self):
        """Select output directory"""
        dir_path = filedialog.askdirectory(
            title="Select Output Directory",
            initialdir=self.output_dir
        )
        
        if dir_path:
            self.output_dir = dir_path
            self.output_label.config(text=self.output_dir, foreground="green")
    
    def reset_fields(self):
        """Reset all fields to default values"""
        for field_key, widget in self.fields.items():
            if isinstance(widget, tk.Text):
                widget.delete("1.0", tk.END)
            else:
                widget.delete(0, tk.END)
                if field_key == "date":
                    widget.insert(0, datetime.now().strftime("%B %d, %Y"))
        
        self.status_var.set("Fields reset")
    
    def get_field_value(self, field_key):
        """Get value from field"""
        widget = self.fields[field_key]
        if isinstance(widget, tk.Text):
            return widget.get("1.0", tk.END).strip()
        else:
            return widget.get().strip()
    
    def generate_cover_letter(self):
        """Generate customized cover letter"""
        # Validate template
        if not self.template_path:
            messagebox.showerror("Error", "Please select a template file first!")
            return
        
        if not os.path.exists(self.template_path):
            messagebox.showerror("Error", "Template file not found!")
            return
        
        # Validate required fields
        college_name = self.get_field_value("college_name")
        department_name = self.get_field_value("department_name")
        
        if not college_name or not department_name:
            messagebox.showerror("Error", "College/University Name and Department Name are required!")
            return
        
        # Run generation in separate thread to prevent UI freeze
        thread = threading.Thread(target=self._generate_in_thread)
        thread.start()
    
    def _generate_in_thread(self):
        """Generate cover letter in background thread"""
        try:
            self.progress.start()
            self.status_var.set("Generating cover letter...")
            self.root.update()
            
            # Get all field values
            placeholders = {
                "[DATE]": self.get_field_value("date"),
                "[COLLEGE/UNIVERSITY NAME]": self.get_field_value("college_name"),
                "[DEPARTMENT NAME]": self.get_field_value("department_name"),
                "[COLLEGE ADDRESS]": self.get_field_value("college_address"),
                "[CITY, STATE]": self.get_field_value("city_state"),
                "[INSERT INSTITUTIONAL VALUES/FOCUS]": self.get_field_value("institutional_values"),
                "[SIGNATURE LINE]": "",  # Leave empty or add custom
                "[YOUR_LINKEDIN_URL]": self.get_field_value("linkedin_url"),
                "[YOUR_GITHUB_URL]": self.get_field_value("github_url"),
            }
            
            # Load template
            doc = Document(self.template_path)
            
            # Replace placeholders in paragraphs
            for paragraph in doc.paragraphs:
                for placeholder, value in placeholders.items():
                    if placeholder in paragraph.text:
                        # Replace in paragraph
                        for run in paragraph.runs:
                            if placeholder in run.text:
                                run.text = run.text.replace(placeholder, value)
            
            # Replace placeholders in tables (if any)
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        for paragraph in cell.paragraphs:
                            for placeholder, value in placeholders.items():
                                if placeholder in paragraph.text:
                                    for run in paragraph.runs:
                                        if placeholder in run.text:
                                            run.text = run.text.replace(placeholder, value)
            
            # Generate output filename
            college_name = self.get_field_value("college_name").replace(" ", "_")
            output_filename = f"CoverLetter_{college_name}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.docx"
            output_path = os.path.join(self.output_dir, output_filename)
            
            # Save document
            doc.save(output_path)
            
            self.progress.stop()
            self.status_var.set(f"✓ Cover letter generated successfully!")
            
            # Show success message with option to open
            result = messagebox.showinfo(
                "Success",
                f"Cover letter generated successfully!\n\nFile: {output_filename}\n\nLocation: {self.output_dir}",
                detail="Click OK to close this dialog."
            )
            
            # Option to open the file
            if messagebox.askyesno("Open File", "Do you want to open the generated cover letter?"):
                os.startfile(output_path)
        
        except Exception as e:
            self.progress.stop()
            self.status_var.set("Error generating cover letter")
            messagebox.showerror("Error", f"An error occurred:\n\n{str(e)}")
            print(f"Error: {str(e)}")

def main():
    root = tk.Tk()
    app = CoverLetterGenerator(root)
    root.mainloop()

if __name__ == "__main__":
    main()
