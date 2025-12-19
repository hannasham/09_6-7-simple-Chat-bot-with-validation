/* 
Это приложение - мессенджер. В нём вы сможете пообщаться со скромным и немногословным ботом, который может вас приветствовать. Но в будущем мы это исправим. Пока сосредоточимся на доработке кода.

Внимательно изучите программу и проверьте работу мессенджера, запустив его в браузере.

В данный момент в приложении доступна возможность отправлять пустые сообщения без ввода E-mail и текста сообщения. Так быть не должно.

Добавьте валидацию (проверку) ввода данных в этом приложении. 

Проверка E-mail:
- минимальное количество символов в E-mail - 6
- в E-mail обязательно должны присутствовать символы @ и .

Проверка текста сообщения:
- минимальное количество символов в сообщении - 3
- максимальное количество символов - 100

Если пользователь ввёл неверные данные, не соответствующие требованиям ввода, покажите окно alert() с соответствующим текстом.

Это еще не все. Сейчас в каждом сообщении есть кнопка "Удалить", и она не работает. Добавьте удаление сообщения при клике на кнопку, но перед удалением, покажите окно confirm("Вы уверены, что хотите удалить сообщение?") для подтверждения удаления.
*/

// Функция, возвращающая новую кнопку
function getButton(text) {
  let button = document.createElement("button")
  button.classList.add("send-box__btn")
  button.textContent = text
  return button
}

// Функция, возвращающая новый input
function getInput(type, placeholder) {
  let input = document.createElement("input")
  input.classList.add("send-box__inp")
  input.type = type
  input.placeholder = placeholder
  return input
}

// Функция, возвращающая новый textarea
function getTextarea(placeholder) {
  let textarea = document.createElement("textarea")
  textarea.classList.add("send-box__inp")
  textarea.placeholder = placeholder
  return textarea
}

// Функция, возвращающая карточку сообщения
function getMsgCard(email, msg, incoming = false) {
  let msgCard = document.createElement("div")
  msgCard.classList.add("msg-box__card")

  // Если сообщение входящее
  if (incoming === true) {
    // Добавляем класс
    msgCard.classList.add("msg-box__card_incoming")
  }

  let emailSpan = document.createElement("span")
  emailSpan.classList.add("msg-box__email")
  emailSpan.textContent = email

  let msgText = document.createElement("p")
  msgText.classList.add("msg-box__text")
  msgText.textContent = msg

  let removeBtn = document.createElement("button")
  removeBtn.classList.add("msg-box__remove-btn")
  removeBtn.textContent = "Delete"

  removeBtn.onclick = function () {
    if (confirm("Delete this message?")) {
      msgCard.remove()
    } else return;
  }


  // if (confirm("Вы уже подписаны на Yotube-канал?")) {
  //   alert("Ура, рад вас видеть на канале")
  // } else {
  //   alert("Смело подписывайтесь :) Ссылка в консоли")
  //   console.log("https://youtube.com/@alex_dudukalo");
  // }

  msgCard.append(emailSpan, msgText, removeBtn)

  return msgCard
}

// Блок для сообщений
let msgBox = document.createElement("div")
msgBox.classList.add("msg-box")

// Блок для отправки сообщения
let sendBox = document.createElement("div")
sendBox.classList.add("send-box")

// Создание текстовых полей и кнопки
let emailInp = getInput("email", "E-mail")
let msgText = getTextarea("Message")

let emailErrorMsg = document.createElement("label")
emailErrorMsg.classList.add("error")

let textErrorMsg = document.createElement("label")
textErrorMsg.classList.add("error")

let emailDiv = document.createElement("div")
emailDiv.classList.add("email-wrap")
emailDiv.append(emailInp, emailErrorMsg)

let textDiv = document.createElement("div")
textDiv.classList.add("text-wrap")
textDiv.append(msgText, textErrorMsg)

let sendBtn = getButton("Send message")

sendBox.append(emailDiv, textDiv, sendBtn) // Добавление в sendBox

// Отправка сообщения
sendBtn.onclick = function () {
  let emailValue = emailInp.value
  let msgTextValue = msgText.value

  let hasError = false

  //Email Field validation
  emailErrorMsg.textContent = ""
  if (emailValue.length < 6) {
    emailErrorMsg.textContent = "email should be longer as 6 symbols"
    hasError = true
  } else if (emailValue.includes("@") === false || emailValue.includes(".") === false) {
    emailErrorMsg.textContent = "email have @ and ."
    hasError = true
  }

  //Text Field validation
  textErrorMsg.textContent = ""
  if (msgTextValue.length < 3) {
    // alert("text message should be longer as 3 symbols")
    textErrorMsg.textContent = "Text message should be longer as 3 symbols"
    hasError = true
  } else if (msgTextValue.length > 100) {
    textErrorMsg.textContent = "Text message should be NOT longer as 100 symbols"
    // alert("text message should be NOT longer as 100 symbols")
    hasError = true
  }

  // If validation failed, stop
  if (hasError) {
    return
  }


  // Отправка сообщения
  let newMsgCard = getMsgCard(emailValue, msgTextValue)
  msgBox.prepend(newMsgCard) // Добавляем в начало msgBox

  // Ответ от бота
  let botEmail = "bot@kurs.js"
  let botText = `Hi, ${emailValue}! I am Chat Bor and I can only say hello now, but it will be changed soon!.`

  let botMsgCard = getMsgCard(botEmail, botText, true)
  msgBox.prepend(botMsgCard) // Добавляем в начало msgBox

  // Очищаем текст сообщения
  msgText.value = ""
}

document.body.append(sendBox, msgBox)