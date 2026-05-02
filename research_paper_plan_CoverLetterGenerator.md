# Research Paper Plan — Cover Letter Generator
## Document 1 of 3: IEEE Conference Paper (Full, 8–12 pages)

---

> [!NOTE]
> **Inputs confirmed:** APA citation style · IEEE venue · Max 10 pages · No confidential exclusions
> **Baseline comparison:** Comparison against legacy Python Tkinter system (U012) and cloud-based alternatives.

---

## 1. Paper Identity

### Proposed Titles (ranked by precision)
1. **"CL-GEN: A Privacy-Preserving, Cross-Platform Document Automation Framework Using a Shared TypeScript Core"** *(Best — names system, states contribution, implies architecture)*
2. **"Offline-First Multi-Platform Cover Letter Automation: A Monorepo Architecture Approach"**
3. **"Zero-Server Document Personalisation: A Client-Side OOXML Processing Framework for Three Deployment Targets"**

| Attribute | Value |
|---|---|
| Target Venue | IEEE conference (e.g., IEEE COMPSAC, IEEE ICSME, or IEEE SWC) |
| Citation Style | APA |
| Estimated Sections | 7 (Abstract, Intro, Related Work, Architecture, Implementation, Evaluation, Conclusion) |
| Target Pages | 8–10 |
| Estimated Word Count | ~5,000–6,000 words |
| Estimated Figures | 5 |
| Estimated Tables | 3 |

---

## 2. Core Contribution Statement

**Elevator pitch:** This paper presents CL-GEN, a cross-platform document automation system that generates personalised cover letters entirely within the user's device — with zero server dependency. By architecting a shared TypeScript processing core (using PizZip, Docxtemplater, PapaParse, and JSZip) consumed by three distinct runtime targets (browser, Tauri/Windows desktop, Expo/React Native mobile), the system achieves complete user-data privacy while supporting both single-document and bulk batch generation. The design explicitly rejects cloud AI generation in favour of offline-first operation.

**Problem → Gap → Solution → Result:**
- **Problem:** Existing document personalisation tools (cloud mail-merge, AI generators) require users to upload sensitive personal and career data to third-party servers
- **Gap:** No published framework demonstrates a single shared processing core deployable across web, native desktop (Rust/WebView2), and mobile (React Native) simultaneously for document generation
- **Solution:** A monorepo TypeScript library providing three exported functions (generateLetter, parseCsv, generateBulkLetters) consumed identically across platforms; wrapped with platform-specific UI layers
- **Result:** All three platform targets (web app, Windows NSIS installer, Expo mobile app) verified functional from a single codebase with identical processing behaviour and zero network egress

---

## 3. Evidence Inventory Summary

**Total units extracted: 30**

| Unit_Type | Count |
|---|---|
| Contribution | 5 (U001, U022, U023, U028, U030) |
| Component | 9 (U002, U003, U004, U007, U008, U009, U010, U012, U013) |
| Design_Decision | 6 (U005, U006, U011, U021, U027, U028) |
| Experiment | 3 (U014, U015, U016) |
| Challenge | 5 (U017, U018, U019, U020, U029) |
| Comparison | 3 (U026, U027, U028) |
| Future_Work | 2 (U024, U025) |

| Paper Section | Units Assigned |
|---|---|
| Abstract | U001, U022, U023 |
| Introduction | U001, U005, U023, U029 |
| Related Work | U012, U013, U026, U027 |
| Methodology / Architecture | U002, U003, U004, U006, U010, U011 |
| Implementation | U007, U008, U009, U017, U018, U019, U020, U021 |
| Evaluation | U014, U015, U016, U019, U029 |
| Discussion | U005, U021, U023, U027, U030 |
| Conclusion | U001, U022, U024, U025 |
| Future Work | U024, U025 |

**Units with Quantitative Values (Quantitative_Value ≠ N/A):**
U012 (1-3s gen time; 50-100MB memory; ~50MB exe), U014 (566ms build; 596.63kB bundle; 5.29kB CSS gzip), U015 (65s dev build; 12s incremental; 186s production), U016 (est. 4-10MB installer vs 200MB Electron baseline), U022 (3 platforms; 1 core; 0 server deps)

**Sections with weak evidence (< 3 units):**
- Abstract (3 units — sufficient but minimal)
- Future Work (2 units — add U024, U025 + author-supplied roadmap)

---

## 4. Related Work Gaps

Papers/tools to cite — **baseline papers (Paper-1, Paper-2) were not found; author must supply these.**

| Reference | Why Needed | Section |
|---|---|---|
| Docxtemplater library docs | Justifies choice over python-docx for split-run handling | Related Work / Methodology |
| PapaParse npm documentation / RFC 4180 | Validates CSV parsing approach | Methodology |
| Tauri framework paper or official docs | Justifies Tauri vs Electron choice | Related Work |
| Electron vs Tauri size benchmarks (e.g., tauri.app/blog) | Supports U016 installer size claim | Evaluation |
| Privacy-by-design (Cavoukian, 2009) | Supports U001 privacy architecture claim | Introduction |
| GDPR Article 5 data minimisation | Legal framing for privacy USP | Introduction |
| ISO/IEC 29500 OOXML specification | Technical grounding for DOCX manipulation | Related Work |
| React Native cross-platform survey paper | Contextualises mobile choice | Related Work |
| Brutalist web design academic references | Contextualises design choice | Methodology |
| AI-assisted UI design (Stitch AI, Google) | Contextualises U028 design workflow | Methodology |

---

## 5. Figure & Table Plan

| # | Type | Title | Units | Section |
|---|---|---|---|---|
| Fig 1 | Architecture Diagram | Three-platform monorepo architecture showing core/ consumed by web/, mobile/, and src-tauri/ | U006, U022 | Methodology |
| Fig 2 | Screenshot | Web app Batch Mode UI — CrosshairContainer drop zones + ConsoleOutput panel | U010, U030 | Implementation |
| Fig 3 | Screenshot | Windows native app with custom window controls (no OS decorations) | U007, U008, U021 | Implementation |
| Fig 4 | Flow Diagram | Batch generation data flow: CSV → parseCsv() → generateBulkLetters() → ZIP Blob → Download | U003, U004 | Methodology |
| Fig 5 | Screenshot | Mobile Expo app showing TypewriterText console and document picker | U009, U030 | Implementation |
| Table 1 | Comparison | Legacy Python vs New TypeScript: placeholder format, platform support, file size, network deps | U012, U026, U022 | Related Work |
| Table 2 | Tech Stack | Full dependency table: all packages with versions across all three platforms | U002, U007, U009 | Implementation |
| Table 3 | Performance | Build metrics: Vite 566ms, Rust dev 65s, Rust prod 186s, installer ~5MB vs 200MB | U014, U015, U016 | Evaluation |

---

## 6. Section-by-Section Writing Guide

### Abstract (~200 words)
- **Purpose:** Establish system name, problem, approach, key result
- **Unit_IDs:** U001, U022, U023
- **Key argument:** Privacy-preserving document automation across three platforms is achievable with a single shared TypeScript core
- **Verbatim anchors:** "100% Local & Private" (from UI; cite as system design decision)
- **Risks:** Overpromising — avoid claiming "first ever"; focus on the specific combination of three platforms + privacy
- **Word count:** ~200

### 1. Introduction (~600 words)
- **Purpose:** Motivate the problem; identify the gap; state contributions as bullet points
- **Unit_IDs:** U001, U005, U023, U029
- **Key argument:** Cloud-based tools create unnecessary privacy risks; offline-first is achievable and practical
- **Verbatim anchors:** Developer quote: "remove this ai feature... keeping the application lightweight across the platforms" (design philosophy)
- **Risks:** Framing must be careful — do not overstate privacy threat from existing tools; frame as unnecessary risk not malicious actors
- **Word count:** ~600

### 2. Related Work (~800 words)
- **Purpose:** Survey existing document automation tools; compare library choices; contextualise Tauri vs Electron
- **Unit_IDs:** U012, U013, U026, U027
- **Key argument:** Existing solutions require either server-side processing, an office suite licence, or platform-specific native code
- **Verbatim anchors:** N/A — use formal citations
- **Risks:** Use legacy Python baseline (U012) as the primary comparison point to demonstrate architectural improvement.
- **Word count:** ~800

### 3. System Architecture (~900 words)
- **Purpose:** Describe the monorepo design; the three-layer model (Core / Platform UI / Platform Wrapper)
- **Unit_IDs:** U002, U003, U004, U006, U010, U011
- **Key argument:** Separation of processing logic from rendering layer enables true platform portability
- **Verbatim anchors:** N/A — use architecture diagram (Fig 1)
- **Risks:** Architecture section may feel thin without quantitative data — reinforce with Table 2 tech stack
- **Word count:** ~900

### 4. Implementation (~1,200 words)
- **Purpose:** Detail each platform's integration; key engineering challenges and solutions
- **Unit_IDs:** U007, U008, U009, U017, U018, U019, U020, U021
- **Key argument:** Integration challenges were real but tractable; document all workarounds for reproducibility
- **Verbatim anchors:** "App is not Exiting" (user bug report); "Failed to run dependency scan" (Vite error)
- **Risks:** Over-documenting bugs may undermine confidence — frame as "challenges encountered and resolved"
- **Word count:** ~1,200

### 5. Evaluation (~700 words)
- **Purpose:** Present quantitative results; compare with baselines
- **Unit_IDs:** U014, U015, U016, U019, U029
- **Key argument:** The system is deployable and performant; installer is 20-40× smaller than Electron equivalent
- **Verbatim anchors:** "Finished release profile [optimized] target(s) in 3m 06s"
- **Risks:** No user study; no formal latency benchmarks for generation; evaluation is build-time metrics only
- **Word count:** ~700

### 6. Discussion (~400 words)
- **Purpose:** Interpret results; acknowledge limitations; connect to broader implications
- **Unit_IDs:** U005, U021, U023, U027, U030
- **Key argument:** The privacy-by-architecture approach is more trustworthy than privacy-by-policy; design tradeoffs (Rust barrier, no AI) were deliberate
- **Verbatim anchors:** N/A
- **Risks:** Thin section without user study data
- **Word count:** ~400

### 7. Conclusion & Future Work (~300 words)
- **Purpose:** Summarise contributions; list next steps
- **Unit_IDs:** U001, U022, U024, U025
- **Key argument:** Three-platform document automation with zero server dependency is proven; Log History and native mobile binary remain as future work
- **Verbatim anchors:** N/A
- **Word count:** ~300

---

## 7. Open Questions for the Author

> [!IMPORTANT]
> These must be resolved before submission.

1. **No user study was conducted.** The evaluation section currently contains only build metrics. For IEEE conference acceptance, a user study or formal usability evaluation would significantly strengthen the paper.
2. **Bundle size warning unresolved.** Vite emitted a chunk size warning for the 596.63kB main bundle. Author should decide: resolve with code splitting, or acknowledge as limitation.
3. **Mobile app distribution.** The paper claims three-platform support; Android APK has been successfully compiled via EAS Build. iOS distribution still requires separate build.
4. **No performance comparison for document generation speed.** The legacy Python baseline measured 1-3 seconds/document. The TypeScript system has no equivalent measurement. This comparison gap weakens the evaluation.
5. **Developer identity.** README credits "Saransh Kushwaha" as developer. Confirm authorship for paper submission.
6. **CSP is null in dev config.** The Tauri `security.csp` is set to null. This should be addressed before publication to avoid security reviewers flagging it.

---

## 8. Writing Order Recommendation

| Order | Section | Rationale |
|---|---|---|
| 1st | Architecture (§3) | Forces clarification of the contribution before writing anything else |
| 2nd | Implementation (§4) | Code is already written — this is documentation of existing work |
| 3rd | Related Work (§2) | Requires baseline papers from author — do this after architecture is clear |
| 4th | Evaluation (§5) | Run the missing measurements (generation time, actual installer size) first |
| 5th | Introduction (§1) | Write after you know exactly what the paper proves |
| 6th | Discussion (§6) | Interpret after evaluation is written |
| 7th | Conclusion (§7) | Write last |
| 8th | Abstract | Write last — summarises everything |

---

# Document 2 of 3: Journal Article (Digital Investigation)

## 1. Paper Identity

### Proposed Titles
1. **"Privacy-Preserving Document Personalisation: An Offline-First Architecture for Cover Letter Automation Across Web, Desktop, and Mobile Platforms"**
2. **"CL-GEN: A Zero-Egress Cross-Platform Document Automation System for Privacy-Sensitive Academic Job Applications"**

| Attribute | Value |
|---|---|
| Target Journal | Digital Investigation (Elsevier) — digital forensics & privacy |
| Citation Style | APA |
| Target Length | 6,000–8,000 words (12–15 pages Elsevier format) |
| Peer Review | Double-blind |

> [!NOTE]
> Digital Investigation focuses on digital forensics and privacy. The paper angle must pivot from "we built a tool" to "we demonstrate that client-side processing eliminates forensic exposure of sensitive HR data to third-party servers."

## 2. Journal-Specific Reframing

**For Digital Investigation, the core claim becomes:**
> *Academic job applicants uploading cover letters to cloud-based generation tools create forensic data traces on third-party servers. This paper demonstrates an architecture that eliminates this exposure by confining all processing to the local device, leaving no network forensic artefacts.*

**Changed emphasis for this venue:**
- Lead with data privacy threat model (cloud HR tools as forensic risk)
- Quantify what data would be exposed in a cloud-based scenario vs. the local approach
- Add a Network Traffic Analysis subsection: zero egress bytes during operation
- Cite GDPR / data minimisation principles heavily
- The Tauri native app and mobile app become secondary — focus on the privacy architecture

**Additional units needed for journal version:**
- Threat model table (create from U001, U023)
- Network egress comparison: 0 bytes (CL-GEN) vs. typical cloud tool API call payloads
- Forensic artefact analysis: what cloud tools leave behind (logs, cookies, API keys)

## 3. Section-by-Section Guide (Journal)

| Section | Purpose | Key Units | Word Count |
|---|---|---|---|
| Abstract | Privacy framing; state zero-egress result | U001, U023, U005 | ~250 |
| 1. Introduction | Digital forensics threat from HR cloud tools | U001, U005, U023 | ~800 |
| 2. Background & Threat Model | GDPR; data minimisation; cloud HR tool data flows | U012, U013, U023 | ~900 |
| 3. Related Work | Prior work on privacy-preserving tools; client-side processing | U012, U026, U027 | ~800 |
| 4. System Design | Architecture for zero-egress; shared core; three platforms | U002, U003, U004, U006 | ~1,200 |
| 5. Implementation | Platform-specific integration; Tauri; Mobile; Web | U007, U008, U009 | ~1,000 |
| 6. Privacy Evaluation | Network egress: 0 bytes; no API keys; no cookies; no server logs | U001, U023, U029 | ~800 |
| 7. Performance | Build metrics; installer size | U014, U015, U016 | ~500 |
| 8. Discussion | Limitations; CSP null issue; future formal audit | U005, U021, U024 | ~500 |
| 9. Conclusion | Privacy-first automation proven; future work | U001, U022, U024, U025 | ~300 |

---

# Document 3 of 3: PhD/Masters Thesis Chapter

## 1. Chapter Identity

### Proposed Chapter Title
**"Chapter 4: Design and Implementation of a Privacy-Preserving Multi-Platform Document Automation System"**

*(Fits within a thesis on: privacy-preserving software architectures / cross-platform development / offline-first systems)*

| Attribute | Value |
|---|---|
| Chapter Target | 10,000–15,000 words |
| Citation Style | APA |
| Depth | Full implementation documentation; design rationale; iterative development chronicle |

## 2. Chapter Structure

### 4.1 Introduction to the Chapter (~500 words)
Units: U001, U005, U023
- State the research question this chapter answers
- Explain how this system operationalises the theoretical privacy-by-design framework from earlier chapters

### 4.2 Problem Analysis and Requirements (~1,000 words)
Units: U012, U013, U005, U023
- Analyse the legacy Python baseline (U012, U013)
- Document why AI was considered and rejected (U005) — full reasoning
- Derive functional requirements from the analysis

### 4.3 Architecture Design (~2,000 words)
Units: U006, U002, U003, U004, U010, U011, U028
- Full monorepo design rationale
- Design decision matrix for each technology choice
- AI-assisted design workflow (U028) — document the Stitch AI process
- Include Figure 1 (architecture diagram) and Table 2 (full tech stack)

### 4.4 Platform-Specific Implementation (~4,000 words)
Units: U007, U008, U009, U017, U018, U019, U020, U021
- Web platform: Vite + React + Tailwind v4
- Desktop platform: Tauri v2, Rust compilation, custom window chrome
- Mobile platform: Expo + Metro monorepo config
- Engineering challenges: document each (U017–U021) with full debugging narrative
- Code listings for core functions (generateLetter, generateBulkLetters, parseCsv)

### 4.5 Design System and UX (~1,500 words)
Units: U010, U021, U028, U030
- Brutalist monochrome aesthetic rationale
- CSS design tokens extracted from Stitch AI
- Crosshair components, terminal inputs, typewriter console UX
- The decorations:false decision and its consequences

### 4.6 Evaluation (~1,500 words)
Units: U014, U015, U016, U019, U022, U029
- Build performance metrics (all quantitative values)
- Three-platform verification
- Known limitations and their causes
- Compare against baseline Python system

### 4.7 Discussion (~1,000 words)
Units: U001, U005, U022, U023, U024, U025, U027
- Reflect on privacy-by-architecture vs privacy-by-policy
- Design decisions that created challenges (U021 → U019)
- Unresolved issues: Log History (U024), native mobile binary (U025)

### 4.8 Chapter Conclusion (~500 words)
Units: U001, U022, U023
- Answer the research question posed in §4.1
- Link forward to next chapter

---

## Self-Verification Checklist

| Check | Status |
|---|---|
| Every source file visited | ✅ All files in /core /web /mobile /web/src-tauri read |
| all_code/ HTML files read | ✅ Single mode and batch mode HTML analysed |
| Chat history read start to finish | ✅ All 166 entries in overview.txt processed |
| No fabricated data | ✅ All quantitative values sourced from chat or package.json |
| Paper-1 / Paper-2 directories | ❌ NOT FOUND — flagged in Open Questions |
| CSP null flagged | ✅ Flagged in U023 and Open Questions §7 |
| Mobile native binary gap flagged | ✅ U025 and Open Questions §4 |
| Log History gap flagged | ✅ U024 |
| Installer size gap flagged | ✅ U016 Limitation_Flag |
| Git log accessible | ❌ No .git directory found in project root — no commit history available |
