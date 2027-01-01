// =====================================================================
// CONTENT FOR CHIMA UMEAKU'S WEBSITE
// Edit the lists below to change Publications, Experience and News.
//
// Rules:
//  - Each item is inside { } and ends with a comma.
//  - Keep the text inside double quotes "like this".
//  - If your text needs a double quote, use a curly one instead: “ ”
//  - To add an item, copy one whole { ... }, line, paste it, and change the words.
//  - firstAuthor: true  = red line (you are first author)
//    firstAuthor: false = grey line
//  - link: "" means no link.
// =====================================================================

window.SITE = {

  // ---------------- NEWS (newest first) ----------------
  news: [
    { date: "Dec 2026", text: "Served as learning evaluator for the NPSA & UGA Computer Vision Workshop in Irving, Texas." },
    { date: "Oct 2026", text: "Co-authored paper presented at IEEE FIE 2026 in Paphos, Cyprus. Gave a graduate lightning talk at the UGA Engineering Education Seminar Series." },
    { date: "Sep 2026", text: "Co-authored paper presented at SEFI 2026 in Prague." },
    { date: "Jun 2026", text: "Presented “Barriers within Design” at the ASEE Annual Conference in Charlotte, NC." },
    { date: "2026", text: "Received a Student Success & Well-Being Grant for the Through Our Lens project." },
  ],

  // ---------------- EXPERIENCE (newest first) ----------------
  experience: [
    { when: "Aug 2025 to now", title: "Graduate Research Assistant", org: "ACCESS Lab, University of Georgia",
      text: "Survey design and analysis, cognitive interviews, qualitative interviews and thematic analysis, and writing papers for ASEE, IEEE FIE and SEFI." },
    { when: "Dec 2026 to now", title: "Learning Evaluator", org: "ACCESS Lab, University of Georgia",
      text: "Evaluating learning at computer vision training workshops for the pecan processing industry, with UGA Manufacturing Living Labs." },
    { when: "2024 to 2025", title: "Library Technical Support Analyst (remote)", org: "Nnamdi Azikiwe University, Nigeria",
      text: "Maintained and upgraded library systems (OPAC, DSpace, OJS) and managed user access." },
    { when: "2019 to 2022", title: "IT Technologist", org: "MICTU, Nnamdi Azikiwe University, Nigeria",
      text: "Managed the library software and websites, and supervised a computer-based testing system of 500 networked computers." },
    { when: "2016 to 2022", title: "Course Tutor and Staff Trainer", org: "Nnamdi Azikiwe University, Nigeria",
      text: "Taught the university IT course to first-year students, and trained library staff on digital systems." },
    { when: "2016 to 2019", title: "IT Support (part-time)", org: "Nnamdi Azikiwe University, Nigeria",
      text: "Built the university library website and repository, and maintained computers and networks." },
  ],

  // ---------------- PUBLICATIONS ----------------
  // Each group has a heading and a list of papers.
  publications: [
    {
      heading: "Peer-reviewed conference papers",
      papers: [
        { firstAuthor: true,
          citation: "Umeaku, C. F., & Figard, R. (2026). Barriers within design: Understanding disabled students’ experiences in undergraduate engineering programs through a Universal Design for Learning lens.",
          venue: "2026 ASEE Annual Conference & Exposition, Charlotte, NC.",
          link: "https://peer.asee.org/59044" },
        { firstAuthor: false,
          citation: "Omar, F. A., Shanachilubwa, K., Huff, J., Umeaku, C., Figard, R., & Hunsu, N. (2026). A scoping review of women in the engineering workplace.",
          venue: "2026 IEEE Frontiers in Education Conference (FIE), Paphos, Cyprus.",
          link: "https://www.computer.org/csdl/proceedings-article/fie/2026/11807224/2m1xLbUghIQ" },
        { firstAuthor: false,
          citation: "Figard, R., Umeaku, C., & Wang, X. (2026). Analysing social media video data to understand Generation Z’s perceptions of engineering.",
          venue: "54th SEFI Annual Conference, Prague, Czech Republic. Proceedings forthcoming.",
          link: "" },
        { firstAuthor: false,
          citation: "Figard, R., Carr, A. D., & Umeaku, C. F. (2026). But does it pass the Bechdel test? A scoping literature review of the Journal of Engineering Education’s publications over the past 25 years.",
          venue: "2026 ASEE Annual Conference & Exposition, Charlotte, NC.",
          link: "https://peer.asee.org/58743" },
      ],
    },
    {
      heading: "Under review for ASEE 2027",
      papers: [
        { firstAuthor: true,
          citation: "Umeaku, C. F., Carr, A. D., & Figard, R. Developing a survey instrument to examine accessibility and disability inclusion in engineering internships and co-ops.",
          venue: "Educational Research and Methods Division.", link: "" },
        { firstAuthor: false,
          citation: "Johnson, J., Umeaku, C. F., & Figard, R. Exploring the concept of access fatigue through the experiences of disabled women and nonbinary engineering students.",
          venue: "Educational Research and Methods Division.", link: "" },
        { firstAuthor: false,
          citation: "Wang, X., Umeaku, C. F., & Figard, R. Exploring career preparation patterns in computer science content on TikTok.",
          venue: "Educational Research and Methods Division.", link: "" },
        { firstAuthor: false,
          citation: "Fakiyesi, V. O., Umeaku, C. F., et al. From content domains to diagnostic attributes in an electric circuits assessment.",
          venue: "Educational Research and Methods Division.", link: "" },
        { firstAuthor: false,
          citation: "Moyaki, D., Umeaku, C. F., et al. Faculty and student perspectives on AI adoption for competency development in engineering and computing education.",
          venue: "Computers in Education Division.", link: "" },
      ],
    },
    {
      heading: "Earlier work in computing",
      papers: [
        { firstAuthor: false,
          citation: "Nwatuzie, G. A., Enyejo, L. A., & Umeaku, C. (2025). Enhancing cloud data security using a hybrid encryption framework integrating AES, DES, and RC6 with file splitting and steganographic key management.",
          venue: "International Journal of Innovative Science and Research Technology, 10(1).",
          link: "https://doi.org/10.5281/zenodo.14792173" },
        { firstAuthor: true,
          citation: "Umeaku, C., Idoko, B., Ejembi, E. V., & Enemali, P. (2024). Machine learning in personalized cancer treatment: Implications for global public health.",
          venue: "GSC Advanced Research and Reviews, 21(2), 138–158.",
          link: "https://doi.org/10.30574/gscarr.2024.21.2.0412" },
        { firstAuthor: false,
          citation: "Ugbane, S. I., Umeaku, C., Idoko, I. P., Enyejo, L. A., Michael, C. I., & Ijiga, O. M. (2024). Optimization of quadcopter propeller aerodynamics using blade element and vortex theory.",
          venue: "International Journal of Innovative Science and Research Technology, 9(10).",
          link: "https://doi.org/10.38124/ijisrt/IJISRT24OCT1820" },
        { firstAuthor: false,
          citation: "Ayoola, V. B., Osam-Nunoo, G., Umeaku, C., & Awotiwon, B. O. (2024). IoT-driven smart warehouses with computer vision for enhancing inventory accuracy and reducing discrepancies in automated systems.",
          venue: "Iconic Research and Engineering Journals, 8(5), 176–210.",
          link: "https://www.irejournals.com/paper-details/1706496" },
        { firstAuthor: true,
          citation: "Umeaku, C. F. (2024). Usability testing of academic websites: A case study of Northumbria University.",
          venue: "Master’s thesis, Northumbria University.",
          link: "https://doi.org/10.13140/RG.2.2.35362.24001" },
        { firstAuthor: true,
          citation: "Umeaku, C. F. (2016). Use of the online public access catalog (OPAC).",
          venue: "In M. I. Anyaegbu (Ed.), Use of library and information technology for higher education (pp. 90–94). Potential Books.",
          link: "" },
      ],
    },
  ],

};
