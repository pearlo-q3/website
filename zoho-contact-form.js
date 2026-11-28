(function () {
  const containers = document.querySelectorAll("[data-zoho-contact-form]");
  if (!containers.length) return;

  const formId = "webform1067348000000804798";
  const analyticsSrc = "https://crm.zohopublic.eu/crm/WebFormAnalyticsServeServlet?rid=ad37cdf45eec3d02cc6231b37a6a6eb142eaac46b3ebe18b7cf3988864cb8e5306aebdf4952124cf6f24995d4ca17e36gid78df512368f766b5539003bc592fc4186bd77dbdc9b369b1190ed60f1f13976egid0dd1a5892a0501a72cabf6684964d43bd51024b51527ea9bb5cd46fb87d1909agid004f663fd604f24fec61e9e085328ca57c366eae5e7837ac4041b39107f70750&tw=167fa954085dc0e79451874d02a6663ff4336f486b08f1698977cf3250b910cd&version=v2";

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
        <input type="text" style="display:none" name="xnQsjsdp" value="23c4ede97a63e32f405338131e216b7801fa6488f6d7c0c994329cdba4fa12a7">
        <input type="hidden" name="zc_gad" id="zc_gad" value="">
        <input type="text" style="display:none" name="xmIwtLD" value="cc360b35594b341f98d6f3a07ea46f4fd8fb0972cc2484d9c4a55dad2b39cf947f08fb0a81c609ba7ee628cfefb623b9">
        <input type="text" style="display:none" name="actionType" value="TGVhZHM=">
        <input type="text" style="display:none" name="returnURL" value="${returnUrl.href}">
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
