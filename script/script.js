
const createElement = (arr) => {
    const htmlElement = arr.map((elem) => `<span class="btn">${elem}</span>`);
    return htmlElement.join(" ");
}

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}

const manageSpiner = (stutus) => {
    if (stutus == true) {
        document.getElementById('spiner').classList.remove('hidden')
        document.getElementById('word-container').classList.add('hidden')
    } else {
        document.getElementById('word-container').classList.remove('hidden')
        document.getElementById('spiner').classList.add('hidden')
    }
}

const loadLessons = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then((res) => res.json())
        .then((json) => displayLessons(json.data))
}
const removeActiveBtn = () => {
    const lessonButtons = document.querySelectorAll('.lessonBtn')
    lessonButtons.forEach((btn) => btn.classList.remove('active'))
}
const loadword = (id) => {
    manageSpiner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then((res) => res.json())
        .then((json) => {
            removeActiveBtn()
            const lessonButton = document.getElementById(`lessonBtn-${id}`)
            lessonButton.classList.add('active')
            displayWord(json.data)
        })
}

const loadWordDetails = async (id) => {
    const url = (`https://openapi.programming-hero.com/api/word/${id}`)
    const res = await fetch(url);
    const detail = await res.json();
    displayDetails(detail.data)
}


const displayDetails = (id) => {
    console.log(id)
    const detailContainer = document.getElementById('detail-container')
    detailContainer.innerHTML = `
    <div class="font-bangla space-y-5">
                    <h2 class="text-3xl font-bold">${id.word} (  <i class="fa-solid fa-microphone"></i> : ${id.pronunciation})</h2>
                    <div>
                        <p class="font-bold">Meaning</p>
                        <p class="font-bangla">${id.meaning}</p>
                    </div>
                    <div>
                        <p class="font-bold">Example</p>
                        <p>${id.sentence}</p>
                    </div>
                    <div>
                        <p class="font-bold font-bangla">সমার্থক শব্দ গুলো</p>
                        <div>
                        ${createElement(id.synonyms)}
                        </div>
                    </div>
                </div>
                <p class="w-1/2 bg-blue-500 text-white rounded-xl p-3 mt-5">Complete Learning</p>
    `;
    document.getElementById('word_details').showModal();

}

const displayWord = (words) => {
    const wordContainer = document.getElementById('word-container')
    wordContainer.innerHTML = '';

    if (words.length == 0) {
        wordContainer.innerHTML = `
        <div class="col-span-full text-center w-11/12 mx-auto rounded-lg p-10 mb-10 space-y-4 ">
            <i class="fa-solid fa-triangle-exclamation text-6xl"></i>
            <p class="text-lg text-gray-600 font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <p class="text-4xl font-bold font-bangla">নেক্সট Lesson এ যান</p>
        </div>
        `;
        manageSpiner(false)
        return;
    }

    words.forEach((word) => {
        const card = document.createElement('div')
        card.innerHTML = `
            <div class=" bg-gray-100 flex flex-col p-5 rounded-xl">
                <div class="flex flex-col text-center space-y-3 font-bangla">
                    <p class="text-2xl font-bold">${word.word ? word.word : 'শব্দ পাওয়া যায়নি'}</p>
                    <p class="font-semibold">Meaning / Pronounciation</p>
                    <p class="font-semibold font-bangla">${word.meaning ? word.meaning : 'অর্থ পাওয়া যায়নি'} / ${word.pronunciation ? word.pronunciation : 'Prorunciation পাওয়া যায়নি'}</p>
                </div>
                <div class="p-5 flex justify-between">
                    <button onclick="loadWordDetails(${word.id})" class="btn btn-soft hover:bg-blue-400/80 bg-gray-200"><i
                            class="fa-solid fa-circle-question"></i></button>
                    <button onclick="pronounceWord('${word.word}')" class="btn btn-soft hover:bg-blue-400/80 bg-gray-200"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        </div>
        `
        wordContainer.append(card)
        manageSpiner(false)
    })
}
const displayLessons = (lesson) => {
    const levelContainer = document.getElementById('button')
    levelContainer.innerHTML = '';
    lesson.forEach((elem) => {
        const btnDiv = document.createElement('div')
        btnDiv.innerHTML = `
        <button id="lessonBtn-${elem.level_no}" onclick="loadword(${elem.level_no})" class='btn btn-primary btn-outline lessonBtn '><i class="fa-solid fa-book-open"></i> Lesson-${elem.level_no}
        </button>
        `;
        levelContainer.appendChild(btnDiv)
    })
}
loadLessons()

document.getElementById('search-btn').addEventListener('click', () => {
    removeActiveBtn()
    const input = document.getElementById('input-btn');
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue)

    fetch('https://openapi.programming-hero.com/api/words/all')
        .then((res) => res.json())
        .then((data) => {
            const allword = data.data;

            const filterword = allword.filter((word) => word.word.toLowerCase().includes(searchValue));

            displayWord(filterword)
        })

})