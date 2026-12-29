import React from "react";
import { fireEvent, render, wait, within } from "@testing-library/react";
import App from "./App";
import { navbarLinks, projectsData, skillGroups } from "./portfolioData";

const section = (id) => within(document.getElementById(id));

// the test browser cannot draw, so the animated pictures stay off
beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = () => null;
});

test("shows the name and job in the hero", () => {
  render(<App />);
  expect(document.querySelector("h1")).toHaveTextContent(
    "Ganesh Sabale"
  );
  expect(section("home").getByText("Full Stack Developer")).toBeInTheDocument();
});

test("every menu link leads to a section on the page", () => {
  render(<App />);
  navbarLinks.forEach(({ navigateTo }) => {
    expect(document.querySelector(navigateTo)).toBeInTheDocument();
  });
});

test("shows every skill and project", () => {
  render(<App />);
  skillGroups.forEach((group) =>
    group.skills.forEach(({ name }) => {
      expect(section("skills").getByText(name)).toBeInTheDocument();
    })
  );
  projectsData.forEach(({ projectName }) => {
    expect(section("projects").getByText(projectName)).toBeInTheDocument();
  });
});

describe("contact form", () => {
  const fillAndSend = () => {
    render(<App />);
    const contact = section("contact");
    fireEvent.change(contact.getByLabelText("Your name"), {
      target: { value: "Asha" },
    });
    fireEvent.change(contact.getByLabelText("Your email"), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(contact.getByLabelText("Message"), {
      target: { value: "Hello & welcome" },
    });
    fireEvent.submit(document.querySelector(".contact-form"));
    return contact;
  };

  afterEach(() => {
    delete global.fetch;
  });

  test("sends the message and says thank you", async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: true }));
    const contact = fillAndSend();
    await wait(() =>
      expect(contact.getByRole("status")).toHaveTextContent("Thank you")
    );
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("/.netlify/functions/contact");
    expect(JSON.parse(options.body)).toEqual({
      website: "",
      name: "Asha",
      email: "asha@example.com",
      phone: "",
      subject: "",
      message: "Hello & welcome",
    });
    expect(contact.getByLabelText("Message")).toHaveValue("");
  });

  test("asks for the name, email and message", async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: true }));
    render(<App />);
    const contact = section("contact");
    const form = document.querySelector(".contact-form");
    fireEvent.submit(form);
    expect(contact.getByText("Please enter your name")).toBeInTheDocument();
    expect(contact.getByText("Please enter your email")).toBeInTheDocument();
    expect(contact.getByText("Please enter a message")).toBeInTheDocument();
    expect(contact.getByLabelText("Your name")).toHaveFocus();

    fireEvent.change(contact.getByLabelText("Your name"), { target: { value: "Asha" } });
    expect(contact.queryByText("Please enter your name")).toBeNull();
    fireEvent.change(contact.getByLabelText("Your email"), { target: { value: "asha@" } });
    expect(contact.getByText(/enter a valid email/)).toBeInTheDocument();
    fireEvent.submit(form);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("keeps the message and offers email when sending fails", async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 404 }));
    const contact = fillAndSend();
    await wait(() =>
      expect(contact.getByRole("status")).toHaveTextContent("could not be sent")
    );
    expect(contact.getByLabelText("Message")).toHaveValue("Hello & welcome");
  });
});
