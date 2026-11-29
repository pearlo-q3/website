(function () {
  const containers = document.querySelectorAll("[data-zoho-contact-form]");
  if (!containers.length) return;

  const formId = "webform1067348000000804798";
  const analyticsSrc = "https://crm.zohopublic.eu/crm/WebFormAnalyticsServeServlet?rid=0b189607706666e9f6e940a578f8ac582058e2db01253ac45695b25ac7c48198a9d8d6e043b7d8ea51532d8ed9428762gid60cf3ceae3f8edb9493a809802ec5b369ddca2d3570f5a28751b11b5ee4877f2gid887babad259633672a7fb3e80e45ca95afbcb127cd6826cf3ed23399701d6e95gid58e92f5598c80027af2840e76cee823d41f104ff9cfe6c109928b7af88ca8ddb&tw=84206de3e7852495eecbaff4b1c98e8a20d49cc3de158d9f1d6224f66c5f4db4&version=v2";

  if (!document.getElementById("zoho-contact-form-styles")) {
    const style = document.createElement("style");
    style.id = "zoho-contact-form-styles";
    style.textContent = `
      .zoho-contact-component {
        width: 100%;
        max-width: 600px;
        margin: 0 auto;
        padding: 25px;
        box-sizing: border-box;
        background: #F7F7F5;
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
      .zoho-contact-privacy {
        margin: 1rem 0;
        font-size: .8rem;
        line-height: 1.5;
      }
      .zoho-contact-privacy label {
        display: flex;
        align-items: flex-start;
        gap: .6rem;
      }
      .zoho-contact-privacy input { flex: 0 0 auto; margin: .2rem 0 0; }
      .zoho-contact-privacy a { color: var(--color-accent, #b95835); text-decoration: underline; }
      .zoho-contact-privacy-error { margin: .35rem 0 0 1.45rem; color: #aa4c39; }
      .zoho-contact-optin { margin: 1rem 0; }
      .zoho-contact-optin label {
        display: flex;
        align-items: flex-start;
        gap: .6rem;
        font-size: .9rem;
        line-height: 1.5;
      }
      .zoho-contact-optin input {
        flex: 0 0 auto;
        width: 1rem;
        height: 1rem;
        min-height: 0;
        margin: .2rem 0 0;
        padding: 0;
        accent-color: var(--color-primary, #173b3d);
      }
      .zoho-contact-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .zoho-contact-actions input {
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
        border-color: var(--color-border, #cbd5d4);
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
        <input type="text" style="display:none" name="xnQsjsdp" value="b91b720b50be71942bd5f2259de07f4538359214fce419f4bb8b333b09e16d8b">
        <input type="hidden" name="zc_gad" id="zc_gad" value="">
        <input type="text" style="display:none" name="xmIwtLD" value="f1cc383e69aeab2699768334563e32319f31b8a5ef034844c022026a3b90f80947036e49e5db3254e2b19bf561c972f0">
        <input type="text" style="display:none" name="actionType" value="TGVhZHM=">
        <input type="text" style="display:none" name="returnURL" value="${returnUrl.href}">
        <input type="hidden" name="Lead Source" value="Website">
        <!-- Do not remove this code. -->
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
        <div class="zoho-contact-optin">
          <label for="LEADCF117">
            <input type="checkbox" id="LEADCF117" name="LEADCF117" aria-label="Send me helpful resources">
            <span>Send me helpful resources</span>
          </label>
        </div>
        <div class="zoho-contact-privacy">
          <label for="privacyTool1067348000000804798">
            <input autocomplete="off" id="privacyTool1067348000000804798" type="checkbox" aria-checked="false" aria-describedby="privacyErr1067348000000804798" aria-label="Privacy Policy and Terms of Service" name="">
            <span>I agree to the <a href="https://qubecatalyst.com/privacy.html" title="https://qubecatalyst.com/privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy and Terms of Service</a>.</span>
          </label>
          <div id="privacyErr1067348000000804798" class="zoho-contact-privacy-error" aria-live="polite" hidden>Please accept this</div>
        </div>
        <input type="text" style="display:none" name="aG9uZXlwb3Q" value="">
        <div class="zoho-contact-actions">
          <input type="submit" id="formsubmit" class="formsubmit" value="Send message" aria-label="Send message">
          <input type="reset" class="zoho-reset" value="Reset" aria-label="Reset form">
        </div>
      </form>`;

    const form = container.querySelector("form");
    const success = container.querySelector(".zoho-contact-success");
    const privacyConsent = container.querySelector("#privacyTool1067348000000804798");
    const privacyError = container.querySelector("#privacyErr1067348000000804798");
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
      if (!privacyConsent.checked) {
        event.preventDefault();
        privacyError.hidden = false;
        privacyConsent.setAttribute("aria-invalid", "true");
        privacyConsent.focus();
        return;
      }
      privacyError.hidden = true;
      privacyConsent.setAttribute("aria-invalid", "false");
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
    privacyConsent.addEventListener("change", () => {
      if (privacyConsent.checked) {
        privacyError.hidden = true;
        privacyConsent.setAttribute("aria-invalid", "false");
      }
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
