const games = [
  {
    title: "検査判定ゲーム",
    links: [
      {
        url: "https://pazkensa.github.io/kensa-hantei-game-260501-01/",
        label: "プレイする",
      },
      {
        url: "https://kensa-hantei-game-260603-01.vercel.app/",
        label: "プレイする（パスワード必要）",
      },
    ],
    genre: "判定トレーニング",
    level: "基礎から反復",
    description:
      "提示された情報をもとに、検査の見方や判断の流れをテンポよく確認できるゲームです。",
    accent: "#00a6a6",
  },
  {
    title: "検査ぷよぷよゲーム",
    links: [
      {
        url: "https://pazkensa.github.io/kensa-puyopuyo-game-260501-01/",
        label: "プレイする",
      },
    ],
    genre: "パズル学習",
    level: "スキマ時間向け",
    description:
      "落ちものパズルの感覚で、検査に関する知識へ気軽に触れられる学習ゲームです。",
    accent: "#ff6b5f",
  },
];

const gamesGrid = document.querySelector("#games-grid");

gamesGrid.innerHTML = games
  .map(
    (game) => `
      <article class="game-card" style="--accent: ${game.accent}">
        <div class="game-top">
          <div class="game-meta">
            <span class="pill">${game.genre}</span>
            <span class="pill">${game.level}</span>
          </div>
          <h3>${game.title}</h3>
          <p>${game.description}</p>
        </div>
        <div class="game-actions">
          ${game.links
            .map(
              (link) => `
                <a class="button" href="${link.url}" target="_blank" rel="noopener noreferrer">
                  ${link.label}
                </a>
              `,
            )
            .join("")}
        </div>
      </article>
    `,
  )
  .join("");
