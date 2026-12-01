
import {
  fireEvent,
  render,
  screen,
} from "@testing-library/react";

import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  LivingWorldLanding,
} from "./LivingWorldLanding";

describe("LivingWorldLanding", () => {
  it("renders the default content", () => {
    render(<LivingWorldLanding />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Build digital experiences that feel alive.",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("23+"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("React 18/19"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Beautiful by default"),
    ).toBeInTheDocument();
  });

  it("renders custom content", () => {
    render(
      <LivingWorldLanding
        eyebrow="NEW PLATFORM"
        title="Create something remarkable."
        description="A custom product experience."
        primaryLabel="Launch"
        secondaryLabel="Preview"
      />,
    );

    expect(
      screen.getByText("NEW PLATFORM"),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Create something remarkable.",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("A custom product experience."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /Launch/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /Preview/i,
      }),
    ).toBeInTheDocument();
  });

  it("calls the primary action", () => {
    const onPrimaryClick = vi.fn();

    render(
      <LivingWorldLanding
        onPrimaryClick={onPrimaryClick}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /Start building/i,
      }),
    );

    expect(
      onPrimaryClick,
    ).toHaveBeenCalledTimes(1);
  });

  it("calls the secondary action", () => {
    const onSecondaryClick = vi.fn();

    render(
      <LivingWorldLanding
        onSecondaryClick={onSecondaryClick}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /Explore components/i,
      }),
    );

    expect(
      onSecondaryClick,
    ).toHaveBeenCalledTimes(1);
  });

  it("calls the primary action from the navigation CTA", () => {
    const onPrimaryClick = vi.fn();

    render(
      <LivingWorldLanding
        onPrimaryClick={onPrimaryClick}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Get started",
      }),
    );

    expect(
      onPrimaryClick,
    ).toHaveBeenCalledTimes(1);
  });

  it("renders custom stats and features", () => {
    render(
      <LivingWorldLanding
        stats={[
          {
            value: "99%",
            label: "Uptime",
          },
        ]}
        features={[
          {
            title: "Custom feature",
            description: "Custom description",
          },
        ]}
      />,
    );

    expect(
      screen.getByText("99%"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Uptime"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Custom feature"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Custom description"),
    ).toBeInTheDocument();
  });

  it("renders an optional feature icon", () => {
    render(
      <LivingWorldLanding
        features={[
          {
            icon: (
              <span data-testid="feature-icon">
                ✦
              </span>
            ),
            title: "AI powered",
            description: "Intelligent experiences.",
          },
        ]}
      />,
    );

    expect(
      screen.getByTestId("feature-icon"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("AI powered"),
    ).toBeInTheDocument();
  });

  it("supports a custom class name", () => {
    const { container } = render(
      <LivingWorldLanding
        className="custom-landing"
      />,
    );

    expect(
      container.querySelector(
        ".fb-living-world.custom-landing",
      ),
    ).toBeTruthy();
  });

  it("supports custom inline styles", () => {
    render(
      <LivingWorldLanding
        style={{
          padding: "24px",
        }}
      />,
    );

    expect(
      screen.getByRole("region", {
        name: "Product landing page",
      }),
    ).toHaveStyle({
      padding: "24px",
    });
  });

  it("provides valid navigation anchor targets", () => {
    const { container } = render(
      <LivingWorldLanding />,
    );

    const links = [
      "About",
      "Features",
      "Explore",
    ];

    for (const name of links) {
      const link = screen.getByRole("link", {
        name,
        exact: true,
      });

      const href = link.getAttribute("href");

      expect(href).toBeTruthy();

      expect(
        container.querySelector(href!),
      ).toBeInTheDocument();
    }
  });
});
