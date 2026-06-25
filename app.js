(function () {
  "use strict";

  const form = document.getElementById("loginForm");
  const account = document.getElementById("account");
  const password = document.getElementById("password");
  const togglePwd = document.getElementById("togglePwd");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = submitBtn.querySelector(".spinner");
  const formMsg = document.getElementById("formMsg");

  // 显示 / 隐藏密码
  togglePwd.addEventListener("click", function () {
    const isPwd = password.type === "password";
    password.type = isPwd ? "text" : "password";
    togglePwd.style.opacity = isPwd ? "1" : "0.6";
  });

  function setError(input, message) {
    const slot = form.querySelector('.error[data-for="' + input.id + '"]');
    if (slot) slot.textContent = message || "";
    input.classList.toggle("invalid", Boolean(message));
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  // 单字段校验
  function validateAccount() {
    const v = account.value.trim();
    if (!v) return setError(account, "请输入账号或邮箱"), false;
    if (v.includes("@") && !isEmail(v))
      return setError(account, "邮箱格式不正确"), false;
    if (v.length < 3) return setError(account, "账号至少 3 个字符"), false;
    setError(account, "");
    return true;
  }

  function validatePassword() {
    const v = password.value;
    if (!v) return setError(password, "请输入密码"), false;
    if (v.length < 6) return setError(password, "密码至少 6 位"), false;
    setError(password, "");
    return true;
  }

  account.addEventListener("blur", validateAccount);
  password.addEventListener("blur", validatePassword);
  account.addEventListener("input", () => setError(account, ""));
  password.addEventListener("input", () => setError(password, ""));

  function setLoading(loading) {
    submitBtn.disabled = loading;
    spinner.hidden = !loading;
    btnText.textContent = loading ? "登录中" : "登 录";
  }

  function showMsg(text, ok) {
    formMsg.textContent = text;
    formMsg.className = "form-msg " + (ok ? "ok" : "fail");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formMsg.textContent = "";

    const okAccount = validateAccount();
    const okPassword = validatePassword();
    if (!okAccount || !okPassword) return;

    setLoading(true);

    // 模拟登录请求（此处替换为真实接口调用）
    setTimeout(function () {
      setLoading(false);
      const payload = {
        account: account.value.trim(),
        remember: document.getElementById("remember").checked,
      };
      console.log("登录请求 payload:", payload);
      showMsg("登录成功！正在跳转…", true);
      // window.location.href = "/dashboard.html";
    }, 1200);
  });
})();
