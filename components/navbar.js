class Header extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <nav class="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0">
      <a href="/">
          <img id="logo_l" src="img/iclogo_sm_old.png" alt="" height="75px" style="padding: 1px; margin: 10px;">
      </a>
      <button type="button" class="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
          <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarCollapse">
          <div class="navbar-nav ms-auto p-4 p-lg-0">
                <a href="/" class="nav-item nav-link">Home</a>
                <div class="nav-item dropdown">
                    <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">About Us</a>
                    <div class="dropdown-menu bg-light m-0">
                        <a href="/history.html" class="dropdown-item">History of the OBA</a>
                        <a href="/principal-message.html" class="dropdown-item">Principal's Message</a>
                        <a href="/svp-message.html" class="dropdown-item">Senior Vice President's Message</a>
                        <a href="/exco-members.html" class="dropdown-item">2025/2026 Committee</a>
                        <a href="/" class="dropdown-item">Past Committees</a>
                        <a href="/affiliated-parties.html" class="dropdown-item">Affiliated Groups</a>
                    </div>
                </div>

              
                <a href="/education.html" class="nav-item nav-link">Education Projects</a>

                <div class="nav-item dropdown">
                    <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Sports</a>
                    <div class="dropdown-menu bg-light m-0">
                        <a href="/" class="dropdown-item">Athletics</a>
                        <a href="/" class="dropdown-item">Badminton</a>
                        <a href="/sports-basketball.html" class="dropdown-item">Basketball</a>
                        <a href="/sports-cricket.html" class="dropdown-item">Cricket</a>
                        <a href="/sports-gymnastic.html" class="dropdown-item">Gymnastics</a>
                        <a href="/sports-hockey.html" class="dropdown-item">Hockey</a>
                        <a href="/sports-throw-handball.html" class="dropdown-item">Hand Ball/Throw Ball</a>
                        <a href="/sports-tabletennis.html" class="dropdown-item">Table Tennis</a>
                    </div>
                </div>
                
                <div class="nav-item dropdown">
                    <a href="/annualgeneralmeeting.html" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">AGM</a>
                    <div class="dropdown-menu bg-light m-0">
                        <a href="/agm-notices.html" class="dropdown-item">AGM Notices</a>
                        <a href="assets/Rugby Financials 2026.pdf" download="Rugby Financials 2026.pdf" class="dropdown-item">Rugby Financials 2026</a>
                        <a href="assets/Isipathana_FDC_Progress_Report_Jan-Aug_2026-4.pdf" download="Isipathana_FDC_Progress_Report_Jan-Aug_2026-4.pdf" class="dropdown-item">Football Development Committee Report 2026</a>
                        <a href="assets/OBA_Annual Report_2025-2026_Final File.pdfhttps://drive.google.com/file/d/1aueSU7ZHaNuiavqb_ge_tkaaC_rnlcHP/view?usp=sharing" download="OBA_Annual Report_2025-2026_Final File.pdf" class="dropdown-item">Annual Report 2025-2026</a>
                        <a href="assets/ICOBA - Audited Accounts 2025-2026.pdf" download="AGM Report 2025.pdf" class="dropdown-item">Audited Accounts 2025-2026</a>
                        <!-- <a href="assets/AGM Nomination Form 2025.pdf" download="AGM Nomination Form 2025.pdf" class="dropdown-item">AGM Nomination Form 2025</a>-->
                        <!-- <a href="assets/Constitution_Isipathana College OBA.pdf" download="Constitution_Isipathana College OBA.pdf" class="dropdown-item">Constitution of Isipathana College OBA</a> -->
                        <!-- <a href="assets/AGM 2025 Report.pdf" download="AGM Report 2025.pdf" class="dropdown-item">AGM Report 2025</a>-->
                    </div>
                </div>

                <div class="nav-item dropdown">
                    <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Membership</a>
                    <div class="dropdown-menu bg-light m-0">
                        <a href="/membership.html" class="dropdown-item">Membership Forms</a>
                        <a href="/leaving.html" class="dropdown-item">Leaving Certificate Applications</a>
                    </div>
                </div>
                <a href="/news-and-events.html" class="nav-item nav-link">News & Events</a>
                <a href="/downloads.html" class="nav-item nav-link">Downloads</a>
                <a href="/notices.html" class="nav-item nav-link">SGM Notices</a>
                <a href="/contact.html" class="nav-item nav-link">Contact Us</a>
          </div>
          <!-- <a href="" class="btn btn-primary py-4 px-lg-4 rounded-0 d-none d-lg-block">Get A Quote<i class="fa fa-arrow-right ms-3"></i></a> -->
      </div>
  </nav>
      `;
  }
}

class Socialmedia extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <a class="btn btn-link text-light" href="https://www.facebook.com/isipathanacollegeoba" target="_blank"><i class="fab fa-facebook-f"></i></a>
      <a class="btn btn-link text-light" href="https://twitter.com/isipathanaoba?lang=en" target="_blank"><i class="fab fa-twitter"></i></a>
      <a class="btn btn-link text-light" href="javascript:void(0)"><i class="fab fa-linkedin-in"></i></a>
      <a class="btn btn-link text-light" href="javascript:void(0)"><i class="fab fa-instagram"></i></a>
        `;
  }
}

customElements.define("navbar-component", Header);
customElements.define("social-component", Socialmedia);
