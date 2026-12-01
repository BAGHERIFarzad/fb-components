import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",

    globals: true,

    setupFiles: ["./src/test/setup.ts"],

    include: ["src/**/*.test.{ts,tsx}"],

    coverage: {
      provider: "v8",

      reporter: [
        "text",
        "json",
        "html",
      ],

      reportsDirectory: "./coverage",

      include: [
        // Buttons
        "src/buttons/GlowButton.tsx",
        "src/buttons/GlassButton.tsx",
        "src/buttons/MagneticButton.tsx",

        // Data visualization
        "src/data/RadialProgress.tsx",
        "src/data/AnimatedCounter.tsx",
        "src/data/MetricGrid.tsx",

        // UI
        "src/ui/GlassCard.tsx",
        "src/ui/SpotlightCard.tsx",

        // Text
        "src/text/RevealText.tsx",
        "src/text/BlurReveal.tsx",

        // Artificial intelligence
        "src/ai/AiPromptBox.tsx",
        "src/ai/StreamingResponse.tsx",

        // Motion
        "src/motion/GlowCursor.tsx",
        "src/motion/MagneticCursor.tsx",

        // Backgrounds
        "src/backgrounds/AuroraGrid.tsx",
        "src/backgrounds/DotMatrix.tsx",
        "src/backgrounds/GradientMesh.tsx",
        "src/backgrounds/NoiseField.tsx",
        "src/backgrounds/PredictiveArc.tsx",
        "src/backgrounds/SignalParticles.tsx",

        // Heroes
        "src/heroes/SaasLaunchHero.tsx",

        // Landing pages
        "src/landing/StartupLanding.tsx",
        "src/landing/LivingWorldLanding.tsx",
      ],

      thresholds: {
        lines: 80,
        functions: 80,
        branches: 70,
        statements: 80,
      },
    },
  },
});