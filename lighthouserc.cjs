module.exports = {
  ci: {
    collect: {
      url: [
        "http://localhost:3101/",
        "http://localhost:3101/subjects/ai",
        "http://localhost:3101/programs/first-order-unification",
      ],
      numberOfRuns: 1,
      startServerCommand: "npm run start -- --port 3101",
      startServerReadyPattern: "Ready in",
      startServerReadyTimeout: 60_000,
      settings: {
        formFactor: "mobile",
        screenEmulation: {
          mobile: true,
          width: 375,
          height: 812,
          deviceScaleFactor: 1,
          disabled: false,
        },
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.95 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["warn", { minScore: 0.95 }],
        "categories:seo": ["warn", { minScore: 0.95 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "./.lighthouseci",
    },
  },
};
