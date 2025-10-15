var nameInput = document.getElementById("formGroupExampleInput");
var urlInput = document.getElementById("formGroupExampleInput2");
var alertBox = document.querySelector(".box-info");
var alertContent = document.querySelector(".box-conent");
var closeBtn = document.querySelector(".close-btn");
var BookMarkArry = [];
if (localStorage.getItem("bookmark") == null) {
  BookMarkArry = [];
} else {
  BookMarkArry = JSON.parse(localStorage.getItem("bookmark"));
  displaybook();
}

function addBookMark() {
  if (validation() && validationURL()) {
    var bookMark = {
      name: nameInput.value,
      url: urlInput.value,
    };
    BookMarkArry.push(bookMark);
    localStorage.setItem("bookmark", JSON.stringify(BookMarkArry));
    clear();
    displaybook();
  } else {
   alertBox.classList.add("active");
  }
}

function clear() {
  nameInput.value = null;
  urlInput.value = null;
  nameInput.classList.remove("is-valid", "is-invalid");
  urlInput.classList.remove("is-valid", "is-invalid");
}
function displaybook() {
  var cartona = ``;
  for (var i = 0; i < BookMarkArry.length; i++) {
    cartona += `

            <tr>
              <th scope="row">${i + 1}</th>
              <td>${BookMarkArry[i].name}</td>
              <td>
              <a href="${BookMarkArry[i].url}" target="_blank">
                <button type="button" class="btn btn-visit">
                  <i class="fa-solid fa-eye pe-2"></i>
                  visit
                </button>
                </a>
              </td>
              <td>
                <button onclick="deletebook(${i})" type="button" class="btn btn-danger">Delete</button>
              </td>
            </tr>
        `;
  }
  document.getElementById("rowData").innerHTML = cartona;
}
function deletebook(index) {
  BookMarkArry.splice(index, 1);
  localStorage.setItem("bookmark", JSON.stringify(BookMarkArry));
  displaybook();
}
function validation() {
  var regex = /^[a-z ,.'-]{3,}$/i;
  if (regex.test(nameInput.value)) {
    nameInput.classList.add("is-valid");
    nameInput.classList.remove("is-invalid");
    return true;
  } else {
    nameInput.classList.remove("is-valid");
    nameInput.classList.add("is-invalid");
    return false;
  }
}
function validationURL() {
  var regex =
    /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/i;
  if (regex.test(urlInput.value)) {
    urlInput.classList.add("is-valid");
    urlInput.classList.remove("is-invalid");
    return true;
  } else {
    urlInput.classList.remove("is-valid");
    urlInput.classList.add("is-invalid");
    return false;
  }
}


// لما تضغط على الباك جراوند
alertBox.addEventListener("click", (e) => {
  if (!alertContent.contains(e.target)) {
    alertBox.classList.remove("active");
  }
});

// لما تضغط على زر الإكس
closeBtn.addEventListener("click", () => {
  alertBox.classList.remove("active");
});