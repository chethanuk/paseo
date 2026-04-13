const originalEmitWarning = process.emitWarning.bind(process);

process.emitWarning = function emitWarningPatched(warning, ...args) {
  const warningCode =
    (typeof warning === "object" &&
    warning !== null &&
    "code" in warning &&
    typeof warning.code === "string"
      ? warning.code
      : undefined) ?? (typeof args[1] === "string" ? args[1] : undefined);

  if (warningCode === "DEP0040") {
    return;
  }

  return originalEmitWarning(warning, ...args);
};
