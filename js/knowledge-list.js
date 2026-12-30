// The topics that the user knows and can explain, inside the studies form.

import { createField, createTextInput, fillSelect } from "./form-fields.js";
import { KNOWLEDGE_LEVELS } from "./logic/study-options.js";
import { MAX_KNOWLEDGE, findKnowledgeErrors } from "./logic/study-rules.js";
import { createRowElement, createRowList } from "./row-list.js";

function createKnowledgeRow(topic, onRemove) {
  const title = createTextInput(topic?.title ?? "");
  title.setAttribute("list", "course-suggestions");
  const level = document.createElement("select");
  fillSelect(level, KNOWLEDGE_LEVELS, topic?.level ?? "", "Choose a level");
  const description = document.createElement("textarea");
  description.rows = 3;
  description.value = topic?.description ?? "";

  const titleField = createField("Topic", title);
  const levelField = createField("My level", level);
  const descriptionField = createField("Description (optional)", description);

  function read() {
    return {
      title: title.value.trim(),
      description: description.value.trim(),
      level: level.value,
    };
  }

  function showErrors() {
    const errors = findKnowledgeErrors(read());
    titleField.showError(errors.title);
    levelField.showError(errors.level);
    descriptionField.showError(errors.description);
  }

  const fields = [titleField, levelField, descriptionField].map((field) => field.element);
  const element = createRowElement(fields, "Remove topic", onRemove);
  return { element, focus: () => title.focus(), read, showErrors };
}

export const knowledgeList = createRowList({
  list: document.querySelector("#knowledge-list"),
  addButton: document.querySelector("#add-knowledge"),
  maxRows: MAX_KNOWLEDGE,
  createRow: createKnowledgeRow,
});
