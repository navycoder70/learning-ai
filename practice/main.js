import { links, report } from "./common.js";
import { algorithms } from "./algorithms.js";
import { language } from "./language.js";
import { agent } from "./agent.js";
const lessons = [algorithms, language, agent];
links.forEach(([id], index) => {
  const shadow = document.getElementById(id).attachShadow({ mode: "open" });
  shadow.innerHTML =
    '<link rel="stylesheet" href="practice/practice.css"><nav aria-label="Uygulamalar">' +
    links
      .map(
        ([key, title]) =>
          '<a href="#' +
          key +
          '" ' +
          (key === id ? 'aria-current="page"' : "") +
          ">" +
          title +
          "</a>",
      )
      .join("") +
    '</nav><div id="lesson"></div>';
  const $ = (name) => shadow.getElementById(name);
  lessons[index]($("lesson"), $);
});
report();
