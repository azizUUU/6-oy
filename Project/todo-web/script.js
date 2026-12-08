document.getElementById("night-btn")?.addEventListener("click", function () {
    const body = document.querySelector("body");
    body.classList.toggle("body--bg");
    if (body.classList.contains("body--bg")) {
        document.getElementById("night-btn").innerHTML = '<img src="./icons/light2.svg" alt="light mode">';
    } else {
        document.getElementById("night-btn").innerHTML = '<img src="./icons/night.svg" alt="night mode">';
    }
});

const addNoteBtn = document.querySelector("#add-btn");
const addNoteModal = document.querySelector(".add-note");
const cancelBtn = document.querySelector(".cancel-btn");

addNoteBtn?.addEventListener("click", function () {
    addNoteModal?.classList.add("is-open");
});

cancelBtn?.addEventListener("click", function () {
    addNoteModal?.classList.remove("is-open");
});

const Bormi = document.querySelector(".natija");

function TekshirBormi() {
    if (!Bormi) return;
    const Empty = Bormi.children.length > 0;
    Bormi.classList.toggle("yoqNatija", !Empty);
}

const applyBtn = document.querySelector(".apply-btn");

applyBtn?.addEventListener("click", function () {
    const input1 = document.querySelector("#add-input1");
    const input2 = document.querySelector("#add-input2");
    const noteNatija = document.querySelector(".natija");
    const addNoteModal = document.querySelector(".add-note");

    if (!input1 || !input2 || !noteNatija) return;

    const noteTitle = input1.value.trim();
    const noteDescription = input2.value.trim();

    if (!noteTitle || !noteDescription) {
        return;
    }

    noteNatija.insertAdjacentHTML(
        "beforeend",
        `<label class="note-item">
        <span class="note-content">
            <input type="checkbox" class="note-checkbox">
                <h4>${noteTitle}</h4>
                <p>${noteDescription}</p>
            </span>
            <hr>
        </label>`
    );

    input1.value = "";
    input2.value = "";
    addNoteModal?.classList.remove("is-open");
    TekshirBormi();
});

TekshirBormi(); 