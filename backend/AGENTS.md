# AGENTS.md — Backend Rules

- Keep image processing stateless in RAM; never write uploaded files to disk.
- Preserve ONNX input/output contract (`degraded_image` -> `cleaned_image`, shape `[batch, 3, 256, 256]`).
- Run `pytest backend/tests -v` after any modification.
