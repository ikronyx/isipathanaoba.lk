class Header extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <div class="container-fluid bg-dark text-light footer mt-5 py-5 wow fadeIn" data-wow-delay="0.1s">
      <div class="container py-5">
          <div class="row g-5">
              <div class="col-lg-4 col-md-6">
                  <h4 class="text-white mb-4">Our Office</h4>
                  <p class="mb-2"><i class="fa fa-map-marker-alt me-3"></i>Old Boys’ Association, Isipathana College, Isipathana Mawatha, Colombo 05, Sri Lanka</p>
                  <p class="mb-2"><i class="fa fa-envelope me-3"></i>info@isipathanaoba.lk</p>
                  <div class="d-flex pt-2">
                      <a class="btn btn-square btn-outline-light rounded-circle me-2" href="javascript:void(0)"><i class="fab fa-twitter"></i></a>
                      <a class="btn btn-square btn-outline-light rounded-circle me-2" href="javascript:void(0)"><i class="fab fa-facebook-f"></i></a>
                      <a class="btn btn-square btn-outline-light rounded-circle me-2" href="javascript:void(0)"><i class="fab fa-youtube"></i></a>
                      <a class="btn btn-square btn-outline-light rounded-circle me-2" href="javascript:void(0)"><i class="fab fa-linkedin-in"></i></a>
                  </div>
              </div>
              <div class="col-lg-4 col-md-6">
                  <h4 class="text-white mb-4">Service Areas</h4>
                  <a class="btn btn-link" href="education.html">Education Development</a>
                  <a class="btn btn-link" href="sports.html">Sports Management & Development</a>
                  <a class="btn btn-link" href="affiliated.html">Affiliated Associations</a>
              </div>
              <div class="col-lg-4 col-md-6">
                  <h4 class="text-white mb-4">Quick Links</h4>
                  <a class="btn btn-link" href="team.html">Exco Members</a>
                  <a class="btn btn-link" href="project.html">Projects Carried Out</a>
                  <a class="btn btn-link" href="membership.html">Membership</a>
                  <a class="btn btn-link" href="merchandises.html">Merchandises</a>
                  <a class="btn btn-link" href="contant.html">Contact</a>
              </div>
          </div>
      </div>
  </div>
        `;
  }
}

customElements.define("footer-component", Header);
