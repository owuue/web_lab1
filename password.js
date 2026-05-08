function generateRandomPassword(length) {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}

document.getElementById("generate-btn").addEventListener("click", function () {
  const lengthInput = document.getElementById("pass-length").value;
  const length = parseInt(lengthInput, 10);

  if (isNaN(length) || length < 6 || length > 64) {
    alert("Помилка: Введіть число від 6 до 64!");
    return;
  }

  const newPassword = generateRandomPassword(length);
  document.getElementById("pass-result").value = newPassword;
});
