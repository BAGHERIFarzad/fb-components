
import axe from "axe-core";

/**
 * Runs accessibility checks in the jsdom test environment.
 *
 * Color contrast requires real browser rendering and
 * must be validated separately in browser-based tests.
 */
export async function expectNoAccessibilityViolations(
  container: HTMLElement
): Promise<void> {
  const results = await axe.run(container, {
    rules: {
      "color-contrast": {
        enabled: false,
      },
    },
  });

  if (results.violations.length > 0) {
    const message = results.violations
      .map((violation) => {
        const nodes = violation.nodes
          .map((node) => `  - ${node.target.join(", ")}`)
          .join("\n");

        return [
          `${violation.id}: ${violation.help}`,
          violation.description,
          nodes,
        ].join("\n");
      })
      .join("\n\n");

    throw new Error(
      `Accessibility violations found:\n\n${message}`
    );
  }
}
