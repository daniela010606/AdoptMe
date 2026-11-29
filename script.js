
/* ---------------- cats ---------------- */

// selecting the gallery
const gallery = document.querySelector(".cat-gallery");

//check if gallery exists
if (gallery) {

    // Select all the cats
    const cats = gallery.querySelectorAll("article");

    //go through each cat
    cats.forEach(function(cat) {

        //select the button
        const button = cat.querySelector(".story-button");

        //check if the button exists
        if (button) {

            //  hide the story and show the button
            cat.classList.add("story-collapsed");
            button.hidden = false;
            button.setAttribute("aria-expanded", "false");

            // click
            button.addEventListener("click", function() {

                // show or hide the story
                cat.classList.toggle("story-collapsed");

                // check if the story is hidden
                const isHidden = cat.classList.contains("story-collapsed");

                // change the button text
                if (isHidden) {
                    button.textContent = "Read My Story";
                } else {
                    button.textContent = "Show Less";
                }

                // update the button accessibility
                button.setAttribute("aria-expanded", String(!isHidden));

            });
        }
    });
}
