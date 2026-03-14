window.onload = async () => {
  // Restore last search info
  const savedBreed = localStorage.getItem("lastBreed");
  const savedCount = localStorage.getItem("lastCount");
  const savedImages = JSON.parse(localStorage.getItem("lastImages"));

  await loadBreeds();

  // FIXED — use breedDropdown instead of breedInput
  if (savedBreed) document.querySelector("#breedDropdown").value = savedBreed;
  if (savedCount) document.querySelector("#imageCount").value = savedCount;

  if (savedImages && savedImages.length > 0) {
    displayImages(savedImages);
    document.querySelector("#status").innerHTML =
      `<b>Showing last searched breed:</b> ${savedBreed}`;
  }

  document.querySelector("#randomBreedBtn").addEventListener("click", getRandomBreed);

  document.querySelector("#searchBtn").addEventListener("click", async () => {
    const breed = document.querySelector("#breedDropdown").value;
    const count = parseInt(document.querySelector("#imageCount").value);

    if (breed.length === 0) {
      document.querySelector("#status").innerHTML =
        `<span style="color:red;">Please select a breed!</span>`;
      return;
    }

    await getBreedImages(breed, count);
  });
};


//sfetch and display multiple images
//use of code from the API documentation on how to access the data, plus some ai to get the async function to work
async function getBreedImages(breed, count) {
  document.querySelector("#status").innerHTML = `<b>Searching for:</b> ${breed}...`;

  try {
    const response = await fetch(`https://dog.ceo/api/breed/${breed}/images`);
    const data = await response.json();

    if (data.status === "error") {
      document.querySelector("#status").innerHTML =
        `<span style="color:red;">Breed not found. Try another name!</span>`;
      document.querySelector("#imageContainer").innerHTML = "";
      return;
    }

    // randomly select images
    const images = data.message.sort(() => 0.5 - Math.random()).slice(0, count);
    displayImages(images);

    document.querySelector("#status").innerHTML =
      `<b>Success!</b> Showing ${count} image${count > 1 ? "s" : ""} for <i>${breed}</i>.`;

    //Save search info
    localStorage.setItem("lastBreed", breed);
    localStorage.setItem("lastCount", count);
    localStorage.setItem("lastImages", JSON.stringify(images));

  } catch (error) {
    console.error("Error fetching dog images:", error);
    document.querySelector("#status").innerHTML =
      `<span style="color:red;">Something went wrong. Please try again later.</span>`;
  }
}

// Display multiple images in a grid
function displayImages(imageUrls) {
  const container = document.querySelector("#imageContainer");
  container.innerHTML = imageUrls
    .map(url => `<img src="${url}" alt="Dog" class="dog-image">`)
    .join("");
}

//get a random breed fromm the API
// leverages same structed I had to look up above as far as method structure
async function getRandomBreed() {
  document.querySelector("#randomBreedDisplay").innerHTML = "Picking a random breed...";

  try {
    const response = await fetch("https://dog.ceo/api/breeds/list/all");
    const data = await response.json();

    const breeds = Object.keys(data.message);

    // pick random breed
    const randomBreed = breeds[Math.floor(Math.random() * breeds.length)];

    document.querySelector("#randomBreedDisplay").innerHTML =
      `<b>Random Breed:</b> ${randomBreed}`;

  } catch (error) {
    console.error(error);
    document.querySelector("#randomBreedDisplay").innerHTML =
      `<span style="color:red;">Error getting random breed.</span>`;
  }
}

async function loadBreeds() {
  const dropdown = document.querySelector("#breedDropdown");

  try {
    const response = await fetch("https://dog.ceo/api/breeds/list/all");
    const data = await response.json();
    const breeds = data.message;

    // Add each breed and sub-breed to the dropdown
    for (const breed in breeds) {
      const subBreeds = breeds[breed];

      if (subBreeds.length === 0) {
        // Just the breed
        const option = document.createElement("option");
        option.value = breed;
        option.textContent = breed;
        dropdown.appendChild(option);
      } else {
        // Breed with sub-breeds
        subBreeds.forEach(sub => {
          const fullName = `${breed}/${sub}`;
          const option = document.createElement("option");
          option.value = fullName;
          option.textContent = `${breed} (${sub})`;
          dropdown.appendChild(option);
        });
      }
    }
  } catch (error) {
    console.error("Error loading breed list:", error);
  }
}





