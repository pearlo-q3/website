(function () {
  const containers = document.querySelectorAll("[data-zoho-contact-form]");
  if (!containers.length) return;

  const formId = "webform1067348000000804798";
  const analyticsSrc = "https://crm.zohopublic.eu/crm/WebFormAnalyticsServeServlet?rid=7aca602292856103cb2bfdb6d2a4215ac0f6db9980f1675e569b53b1e020053fd88822feaeedceb58d9bd7898ecdc560gid55a0e50a1a2f73ce5249259ec62d09469a698f312fcb704584cc39308ede1aaegid0f904bf0b0d6dc3d214a0293c8bd958838984771c086c85f514ff53d9e6a97c9gidf4f595dd641e48a8df6ed2c80eaeb7dcfb9ee5a53283bfd8c2aed5e57c0a02ce&tw=00940b5d4dbef00cc10f30d89c2f7e5bb156290b03087504d0e324a87d763ef4&version=v2";

  if (!document.getElementById("zoho-contact-form-styles")) {
    const style = document.createElement("style");
    style.id = "zoho-contact-form-styles";
    style.textContent = `
      .zoho-contact-component {
        width: 100%;
        max-width: 600px;
        margin: 0 auto;
        color: var(--color-text, #173b3d);
        font-family: var(--font-body, "Open Sans", Arial, sans-serif);
      }
      .zoho-contact-component[hidden],
      .zoho-contact-success[hidden] { display: none !important; }
      .zoho-contact-title {
        margin: 0 0 1.25rem;
        color: var(--color-text, #173b3d);
        font-size: 1.1rem;
        font-weight: 700;
      }
      .zoho-contact-field { margin: 0 0 1rem; }
      .zoho-contact-field label {
        display: block;
        margin: 0 0 .4rem;
        color: var(--color-text, #173b3d);
        font-size: .9rem;
        font-weight: 600;
      }
      .zoho-contact-field label span { color: #b95835; }
      .zoho-contact-field input,
      .zoho-contact-field textarea {
        display: block;
        width: 100%;
        min-height: 46px;
        padding: .7rem .8rem;
        border: 1px solid var(--color-border, #cbd5d4);
        border-radius: var(--radius-sm, 6px);
        background: var(--color-surface, #fff);
        color: var(--color-text, #173b3d);
        font: inherit;
      }
      .zoho-contact-field textarea { min-height: 130px; resize: vertical; }
      .zoho-contact-field input:focus,
      .zoho-contact-field textarea:focus {
        border-color: var(--color-accent, #b95835);
        outline: 2px solid color-mix(in srgb, var(--color-accent, #b95835) 20%, transparent);
        outline-offset: 1px;
      }
      .zoho-contact-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .zoho-contact-actions button {
        min-height: 46px;
        padding: .7rem 1.1rem;
        border: 1px solid var(--color-border, #cbd5d4);
        border-radius: 999px;
        cursor: pointer;
        font: inherit;
        font-weight: 700;
      }
      .zoho-contact-actions .formsubmit {
        border-color: var(--color-primary, #173b3d);
        background: var(--color-primary, #173b3d);
        color: var(--color-text-inverse, #fff);
      }
      .zoho-contact-actions .formsubmit:disabled { cursor: wait; opacity: .7; }
      .zoho-contact-actions .zoho-reset {
        background: transparent;
        color: var(--color-text, #173b3d);
      }
      .zoho-contact-success {
        padding: 1rem 1.25rem;
        border: 1px solid var(--color-border, #cbd5d4);
        border-left: 4px solid var(--color-accent, #b95835);
        border-radius: var(--radius-md, 10px);
        background: var(--color-surface-2, #f4f7f6);
        color: var(--color-text, #173b3d);
        line-height: 1.6;
      }
    `;
    document.head.append(style);
  }

  const returnUrl = new URL(window.location.href);
  returnUrl.searchParams.set("zoho_contact_success", "1");

  containers.forEach(container => {
    container.classList.add("zoho-contact-component");
    container.innerHTML = `
      <div class="zoho-contact-success" role="status" aria-live="polite" hidden>
        Thanks, your message has been sent. Pearl will be in touch soon.
      </div>
      <form id="${formId}" name="WebToLeads${formId.slice("webform".length)}"
        action="https://crm.zoho.eu/crm/WebToLeadForm" method="POST" accept-charset="UTF-8">
        <input type="text" style="display:none" name="xnQsjsdp" value="7f38653a9b883334a0e97743a980d81c95c79492186f11332d9907426b679ee6">
        <input type="hidden" name="zc_gad" id="zc_gad" value="">
        <input type="text" style="display:none" name="xmIwtLD" value="2a4493bb213c25af54f39adf373ad1561cf67bb08aba44e63ff9f9eacae9ffb8af04784b22736ead4e2cc8bf35ec357f">
        <input type="text" style="display:none" name="actionType" value="TGVhZHM=">
        <input type="text" style="display:none" name="returnURL" value="${returnUrl.href}">
        <!-- Do not remove this code. -->
        <div class="zoho-contact-title">Q3 website contact form</div>
        <div class="zoho-contact-field">
          <label for="First_Name">First Name <span aria-hidden="true">*</span></label>
          <input type="text" id="First_Name" name="First Name" maxlength="40" autocomplete="given-name" required>
        </div>
        <div class="zoho-contact-field">
          <label for="Last_Name">Last Name <span aria-hidden="true">*</span></label>
          <input type="text" id="Last_Name" name="Last Name" maxlength="80" autocomplete="family-name" required>
        </div>
        <div class="zoho-contact-field">
          <label for="Email">Email <span aria-hidden="true">*</span></label>
          <input type="email" id="Email" name="Email" maxlength="100" autocomplete="email" required>
        </div>
        <div class="zoho-contact-field">
          <label for="Company">Company <span aria-hidden="true">*</span></label>
          <input type="text" id="Company" name="Company" maxlength="200" autocomplete="organization" required>
        </div>
        <div class="zoho-contact-field">
          <label for="Description">Tell us how we can help <span aria-hidden="true">*</span></label>
          <textarea id="Description" name="Description" required></textarea>
        </div>
        <input type="text" style="display:none" name="aG9uZXlwb3Q" value="">
        <div class="zoho-contact-actions">
          <input type="submit" id="formsubmit" class="formsubmit" value="Send message" aria-label="Send message">
          <input type="reset" class="zoho-reset" value="Reset" aria-label="Reset form">
        </div>
      </form>`;

    const form = container.querySelector("form");
    const success = container.querySelector(".zoho-contact-success");
    if (new URLSearchParams(window.location.search).get("zoho_contact_success") === "1") {
      form.hidden = true;
      success.hidden = false;
      window.QUBE_FORM_SUCCESS?.("zoho-contact-form");
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("zoho_contact_success");
      window.history.replaceState({}, "", cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
    }

    form.addEventListener("submit", event => {
      if (!form.reportValidity()) {
        event.preventDefault();
        return;
      }
      document.charset = "UTF-8";
      const params = new URLSearchParams(window.location.search);
      if (params.get("service") === "smarturl" && !form.querySelector('[name="service"]')) {
        const service = document.createElement("input");
        service.type = "hidden";
        service.name = "service";
        service.value = "smarturl";
        form.append(service);
      }
      form.querySelector(".formsubmit").disabled = true;
    });
  });

  // Do not remove this Zoho WebForm analytics tracking code.
  if (!document.getElementById("wf_anal")) {
    const analytics = document.createElement("script");
    analytics.id = "wf_anal";
    analytics.src = analyticsSrc;
    document.head.append(analytics);
  }
})();
