const courses = [
    {
        title: "JavaScript Basics",
        category: "Programming",
        level: "Beginner",
        rating: 8.7,
        price: 40,
    },

    {
        title: "Advanced JavaScript",
        category: "Programming",
        level: "Advanced",
        rating: 9.2,
        price: 90,
    },

    {
        title: "UI Design Fundamentals",
        category: "Design",
        level: "Beginner",
        rating: 8.4,
        price: 35,
    },

    {
        title: "Figma Masterclass",
        category: "Design",
        level: "Intermediate",
        rating: 9,
        price: 60,
    },

    {
        title: "Digital Marketing",
        category: "Marketing",
        level: "Beginner",
        rating: 7.9,
        price: 30,
    },

    {
        title: "React Development",
        category: "Programming",
        level: "Intermediate",
        rating: 9.1,
        price: 75,
    },

    {
        title: "Brand Strategy",
        category: "Marketing",
        level: "Advanced",
        rating: 8.5,
        price: 70,
    },
];

const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const levelSelect = document.querySelector("#levelSelect");
const priceInput = document.querySelector("#priceInput");
const resetButton = document.querySelector("#resetButton");


const coursesContainer = document.querySelector("#coursesContainer");
const results = document.querySelector("#results");

displayCourses(courses);

function displayCourses(filteredCourses){

    results.textContent = `Results: ${filteredCourses.length}`;

    if(filteredCourses.length === 0){
        coursesContainer.innerHTML = `
        <div class="no-courses">No Courses Found</div>`;
        return;
    }

    const courseCards = filteredCourses.map((course) => {
        return `
        <article class="course-card">
        <h2>${course.title}</h2>
        <p class="category">${course.category}</p>
        <p class="level">${course.level}</p>
        <p class="rating">Rating: ${course.rating}</p>
        <p class="price">$${course.price}</p>
        </article>
        `;
    }).join("")

    coursesContainer.innerHTML = courseCards;
}

function filterCourses(){
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;
    const selectedLevel = levelSelect.value;
    const maximumPrice = priceInput.value;

    const filteredCourses = courses.filter((course) => {
        const title = course.title.toLowerCase();

        const matchesSearch = title.includes(searchText);
        const matchesCategory =
            selectedCategory === "" ||
            course.category === selectedCategory;

        const matchesLevel =
            selectedLevel === "" ||
            course.level === selectedLevel;

        const matchesPrice =
            maximumPrice === "" ||
            course.price <= maximumPrice;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesLevel &&
            matchesPrice
        );
    });

    displayCourses(filteredCourses);
}

searchInput.addEventListener("input", () => {
    filterCourses();
});
categorySelect.addEventListener("change", () => {
    filterCourses();
});
levelSelect.addEventListener("change", () => {
    filterCourses();
});
priceInput.addEventListener("input", () => {
    filterCourses();
});

resetButton.addEventListener("click", () =>{
    searchInput.value = "";
    categorySelect.value = "";
    levelSelect.value = "";
    priceInput.value = "";

    displayCourses(courses);
});