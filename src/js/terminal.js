window.DevTerminal = {
  init(config) {
    const output = document.getElementById("terminalOutput");
    const input = document.getElementById("terminalInput");

    const print = (text) => {
      const div = document.createElement("div");
      div.className = "term-line";
      div.textContent = text;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    };

    print(`Welcome to ${config.handle}@devfolio — Type "help" for available commands.`);

    const commands = {
      help: () =>
        "Available commands:\n  whoami     - Display developer profile\n  skills     - List technical stack\n  projects   - Show featured repositories\n  socials    - Display contact & social links\n  clear      - Clear terminal screen",
      whoami: () => `${config.name} (@${config.handle})\nRole: ${config.role}\nLocation: ${config.location}\nStatus: ${config.availability}`,
      skills: () =>
        config.skills.map((g) => `[${g.category}]\n  ${g.items.join(", ")}`).join("\n"),
      projects: () =>
        config.projects.map((p, i) => `${i + 1}. ${p.title} -> ${p.repoUrl}`).join("\n"),
      socials: () =>
        Object.entries(config.socials)
          .map(([k, v]) => `${k.toUpperCase()}: ${v}`)
          .join("\n"),
      clear: () => {
        output.innerHTML = "";
        return "";
      }
    };

    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const raw = input.value.trim();
      input.value = "";
      if (!raw) return;

      print(`$ ${raw}`);
      const cmd = raw.toLowerCase();
      if (commands[cmd]) {
        const res = commands[cmd]();
        if (res) print(res);
      } else {
        print(`Command not found: ${raw}. Type "help" to see valid commands.`);
      }
    });
  }
};
