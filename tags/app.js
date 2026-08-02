const form = document.getElementById("search-form");
const tagInput = document.getElementById("tag-input");
const passInput = document.getElementById("tag-input2");

if (form && tagInput && passInput) {
	form.addEventListener("submit", (event) => {
		event.preventDefault();
		console.log("entered data is:", tagInput.value + " " + passInput.value);
	});
}

const tagInput3 = document.getElementById("tag-input3");
const tagInput3Feedback = document.getElementById("tag-input3-feedback");


if (tagInput3 && tagInput3Feedback) {
	const setTagInput3ValidationState = (isValid) => {
		tagInput3.style.border = isValid ? "2px solid #166534" : "2px solid #b91c1c";
		tagInput3.setAttribute("aria-invalid", String(!isValid));
		tagInput3Feedback.textContent = isValid ? "Looks good. Minimum length met." : "Enter at least 4 characters.";
		tagInput3Feedback.style.color = isValid ? "#166534" : "#b91c1c";
	};

	setTagInput3ValidationState(tagInput3.value.length > 3);

	tagInput3.addEventListener("input", () => {
		const isValid = tagInput3.value.length > 3;
		setTagInput3ValidationState(isValid);

		if (isValid) {
			console.log("direct input from tag-input3:", tagInput3.value);
		}
	});
}

