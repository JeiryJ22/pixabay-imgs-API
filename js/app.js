let form = document.querySelector("#formulario");
let result = document.querySelector("#resultado");
let pagination = document.querySelector("#paginacion");
let registersPerPage = 40;
let totalPages, iterator;
let actualPage = 1;

window.onload = () => {
  form.addEventListener("submit", formValidation);
};

function formValidation(e) {
  e.preventDefault();
  let search = document.querySelector("#termino").value;

  if (search === "") {
    showAlert("Agregue un término de búsqueda");
    return;
  }

  getApiData();
}

function showAlert(message) {
  let alertExist = document.querySelector(".alert-message");

  if (!alertExist) {
    let alert = document.createElement("p");
    alert.classList.add(
      "alert-message",
      "bg-danger",
      "text-light",
      "text-center",
      "mt-2",
      "rounded-2",
      "mx-auto",
      "py-2",
      "w-25"
    );
    alert.innerHTML = `
            <strong class="d-block fw-bold">Error!!</strong>
            <span class="d-block d-sm-inline">${message}</span>
        `;

    form.appendChild(alert);

    setTimeout(() => {
      alert.remove();
    }, 3000);
  }
}

async function getApiData() {
  let search = document.querySelector("#termino").value;

  let key = "38655336-b767b7339e1eedec19f937ac4";
  let apiUrl = `https://pixabay.com/api/?key=${key}&q=${search}&per_page=${registersPerPage}&page=${actualPage}`;

  try {
    const response = await fetch(apiUrl);
    const result = await response.json();
    totalPages = pagesCalculator(result.totalHits);
    showApiData(result.hits);
  } catch (error) {
    console.log(error);
  }
}

function showApiData(data) {
  // console.log(data);
  while (result.firstChild) {
    result.removeChild(result.firstChild);
  }

  data.forEach((element) => {
    let { previewURL, views, likes, comments, downloads, largeImageURL, user } =
      element;

    result.innerHTML += `
        <div class="top col-12 col-sm-6 col-md-4 col-lg-3 mb-2">
            <div class="card h-auto shadow-sm-dark mx-2 my-1">
                 <img class="image-fixed rounded-top" src="${previewURL}">
                        <div class="card-body p-2">
                            <p class="mb-1"><strong>Likes: </strong>${likes}</p>
                            <p class="mb-1"><strong>Comments: </strong>${comments}</p>
                            <p class="mb-1"><strong>Views: </strong>${views}</p>
                            <p class="mb-1"><strong>Downloads: </strong>${downloads}</p>
                            <p class="mb-1"><strong>Creator: </strong>${user}</p>
                            <a href="${largeImageURL}" target="_blank" rel="noopener noreferrer" class="hc-image btn w-100 text-light text-uppercase fw-bold">Ver imagen</a>
                        </div>
                </div>
        </div>
        `;
  });

  while (pagination.firstChild) {
    pagination.removeChild(pagination.firstChild);
  }
  printPager();
}

function pagesCalculator(total) {
  return parseInt(Math.ceil(total / registersPerPage));
}

function* createPager(total) {
  for (let i = 1; i <= total; i++) {
    yield i;
  }
}

function printPager() {
  iterator = createPager(totalPages);

  while (true) {
    let { value, done } = iterator.next();
    if (done) return;

    const pagerButton = document.createElement("a");
    pagerButton.href = "#";
    pagerButton.dataset.page = value;
    pagerButton.textContent = value;
    pagerButton.classList.add(
      "page-link",
      "bg-warning",
      "text-dark",
      "mx-2",
      "p-2",
      "rounded",
      "mb-2"
    );
    pagerButton.style.textDecoration = "none";
    pagerButton.onclick = () => {
      actualPage = value;
      getApiData();
    };
    pagination.appendChild(pagerButton);
  }
}
