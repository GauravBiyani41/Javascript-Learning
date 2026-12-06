// sort by length, and alphabetically when lengths are equal
const sentence = "My name is Gauri Biyani";

const result = sentence.split(" ")
    .sort((a, b) => {

        if (a.length === b.length) {
            return a.localeCompare(b, "en");
        }

        return a.length - b.length;
    })
    .join(" ");

console.log(result);