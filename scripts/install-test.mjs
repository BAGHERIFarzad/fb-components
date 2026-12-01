
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  rmSync,
  existsSync,
} from "node:fs";

import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const PACKAGE_NAME = "@farzadbagheri/fb-components";

const REACT_VERSIONS = ["18", "19"];

const EXPECTED_EXPORTS = {
  backgrounds: [
    "PredictiveArc",
    "SignalParticles",
    "DotMatrix",
    "GradientMesh",
    "AuroraGrid",
    "NoiseField",
  ],

  buttons: [
    "MagneticButton",
    "GlowButton",
    "GlassButton",
  ],

  text: [
    "RevealText",
    "BlurReveal",
  ],

  ui: [
    "SpotlightCard",
    "GlassCard",
  ],

  motion: [
    "GlowCursor",
    "MagneticCursor",
  ],

  ai: [
    "AiPromptBox",
    "StreamingResponse",
  ],

  heroes: [
    "SaasLaunchHero",
  ],

  landing: [
    "StartupLanding",
    "LivingWorldLanding",
  ],

  data: [
    "AnimatedCounter",
    "RadialProgress",
    "MetricGrid",
  ],
};

const projectRoot = process.cwd();

const npmCli = process.env.npm_execpath;

if (!npmCli || !existsSync(npmCli)) {
  throw new Error(
    "Run this script using npm run install-test."
  );
}

function runNpm(args, cwd, capture = false) {
  console.log(`> npm ${args.join(" ")}`);

  return execFileSync(
    process.execPath,
    [npmCli, ...args],
    {
      cwd,
      encoding: "utf8",
      stdio: capture ? "pipe" : "inherit",
    }
  );
}

function runNode(args, cwd) {
  console.log(`> node ${args.join(" ")}`);

  return execFileSync(
    process.execPath,
    args,
    {
      cwd,
      stdio: "inherit",
    }
  );
}

function writeJson(file, data) {
  writeFileSync(
    file,
    JSON.stringify(data, null, 2),
    "utf8"
  );
}

const tempDirectory = mkdtempSync(
  join(tmpdir(), "fb-components-install-test-")
);

console.log("");
console.log("FB Components fresh install test");
console.log("--------------------------------");
console.log(`Temporary directory: ${tempDirectory}`);
console.log("");

try {
  /*
   * STEP 1 — Pack the actual distributable package.
   */

  console.log("1. Packing FB Components...");

  const packOutput = runNpm(
    [
      "pack",
      "--json",
      "--pack-destination",
      tempDirectory,
    ],
    projectRoot,
    true
  );

  const packResult = JSON.parse(packOutput);

  if (
    !Array.isArray(packResult) ||
    !packResult[0]?.filename
  ) {
    throw new Error(
      "Unable to determine generated package tarball."
    );
  }

  const tarballPath = resolve(
    tempDirectory,
    packResult[0].filename
  );

  if (!existsSync(tarballPath)) {
    throw new Error(
      `Tarball was not created: ${tarballPath}`
    );
  }

  console.log(`Packed: ${packResult[0].filename}`);

  /*
   * STEP 2 — Test independent React consumers.
   */

  for (const reactVersion of REACT_VERSIONS) {
    console.log("");
    console.log("================================");
    console.log(`Testing React ${reactVersion}`);
    console.log("================================");

    const consumerDirectory = join(
      tempDirectory,
      `react-${reactVersion}`
    );

    mkdirSync(consumerDirectory, {
      recursive: true,
    });

    writeJson(
      join(consumerDirectory, "package.json"),
      {
        name: `fb-components-react-${reactVersion}-test`,
        version: "1.0.0",
        private: true,
        type: "module",
      }
    );

    /*
     * STEP 3 — Install React and the package.
     */

    console.log("");
    console.log("Installing consumer dependencies...");

    runNpm(
      [
        "install",
        `react@${reactVersion}`,
        `react-dom@${reactVersion}`,
        tarballPath,
      ],
      consumerDirectory
    );

    runNpm(
      [
        "install",
        "--save-dev",
        "typescript@5.9.3",
        `@types/react@${reactVersion}`,
        `@types/react-dom@${reactVersion}`,
      ],
      consumerDirectory
    );

    /*
     * STEP 4 — Validate ESM, CJS and CSS exports.
     */

    const verificationScript = `
import * as FB from "${PACKAGE_NAME}";
import React from "react";

import { createRequire } from "node:module";
import { existsSync } from "node:fs";

const require = createRequire(import.meta.url);

const packageName = ${JSON.stringify(PACKAGE_NAME)};

const expectedExports = ${JSON.stringify(
      EXPECTED_EXPORTS,
      null,
      2
    )};

const expectedReactVersion = "${reactVersion}";

if (
  !React.version.startsWith(
    expectedReactVersion + "."
  )
) {
  throw new Error(
    "Unexpected React version: " + React.version
  );
}

console.log("React version:", React.version);

const commonJsRoot = require(packageName);

const rootNames =
  Object.values(expectedExports).flat();

for (const name of rootNames) {
  if (!(name in FB)) {
    throw new Error(
      "Missing ESM root export: " + name
    );
  }

  if (!(name in commonJsRoot)) {
    throw new Error(
      "Missing CommonJS root export: " + name
    );
  }
}

if (Object.keys(FB).length !== rootNames.length) {
  throw new Error(
    "Unexpected public root export count."
  );
}

console.log(
  "Root ESM exports:",
  Object.keys(FB).length
);

console.log(
  "Root CommonJS exports:",
  Object.keys(commonJsRoot).length
);

for (
  const [category, names]
  of Object.entries(expectedExports)
) {
  const subpath = packageName + "/" + category;

  const esmExports = await import(subpath);
  const cjsExports = require(subpath);

  for (const name of names) {
    if (!(name in esmExports)) {
      throw new Error(
        "Missing ESM export: " + subpath + "/" + name
      );
    }

    if (!(name in cjsExports)) {
      throw new Error(
        "Missing CommonJS export: " + subpath + "/" + name
      );
    }
  }

  const cssPath = require.resolve(
    packageName + "/" + category + ".css"
  );

  if (!existsSync(cssPath)) {
    throw new Error(
      "Missing category CSS: " + category
    );
  }

  console.log(
    "PASS:",
    category,
    names.length + " components",
    "| ESM | CJS | CSS"
  );
}

const rootCss = require.resolve(
  packageName + "/styles.css"
);

if (!existsSync(rootCss)) {
  throw new Error("Missing root stylesheet.");
}

console.log("Root CSS: PASS");

console.log("");
console.log("Runtime package verification PASSED.");
`;

    writeFileSync(
      join(consumerDirectory, "test.mjs"),
      verificationScript,
      "utf8"
    );

    runNode(
      ["test.mjs"],
      consumerDirectory
    );

    /*
     * STEP 5 — Validate consumer TypeScript usage.
     */

    console.log("");
    console.log("Checking TypeScript declarations...");

    writeJson(
      join(consumerDirectory, "tsconfig.json"),
      {
        compilerOptions: {
          target: "ES2020",
          module: "NodeNext",
          moduleResolution: "NodeNext",
          jsx: "react-jsx",
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          esModuleInterop: true,
        },
        include: ["consumer.tsx"],
      }
    );

    const categoryImports = Object.entries(
      EXPECTED_EXPORTS
    )
      .map(([category, names]) =>
        `import { ${names.join(", ")} } from "${PACKAGE_NAME}/${category}";`
      )
      .join("\n");

    const publicNames = Object.values(
      EXPECTED_EXPORTS
    ).flat();

    const consumerSource = `
import * as FB from "${PACKAGE_NAME}";

${categoryImports}

export const publicComponents = [
  ${publicNames.join(",\n  ")}
];

export const rootComponents = [
  ${publicNames.map((name) => `FB.${name}`).join(",\n  ")}
];

export function ConsumerExample() {
  return (
    <GlowButton>
      Get started
    </GlowButton>
  );
}
`;

    writeFileSync(
      join(consumerDirectory, "consumer.tsx"),
      consumerSource,
      "utf8"
    );

    const tscPath = join(
      consumerDirectory,
      "node_modules",
      "typescript",
      "bin",
      "tsc"
    );

    runNode(
      [tscPath, "--noEmit"],
      consumerDirectory
    );

    console.log("TypeScript declarations: PASS");
    console.log("");
    console.log(
      `React ${reactVersion} consumer verification PASSED.`
    );
  }

  console.log("");
  console.log("================================");
  console.log("FB Components install-test PASSED");
  console.log("React 18: PASS");
  console.log("React 19: PASS");
  console.log("ESM exports: PASS");
  console.log("CommonJS exports: PASS");
  console.log("CSS resolution: PASS");
  console.log("TypeScript declarations: PASS");
  console.log("================================");

} catch (error) {
  console.error("");
  console.error("FB Components install-test FAILED.");

  if (error instanceof Error) {
    console.error(error.message);
  }

  process.exitCode = 1;

} finally {
  rmSync(tempDirectory, {
    recursive: true,
    force: true,
  });
}
