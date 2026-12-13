# An RuiHe · 安瑞和

Personal academic homepage: **https://anruihe.github.io**.

Built with Jekyll for GitHub Pages, using an adaptation of [Rongsheng Wang’s template](https://github.com/w-r-s/w-r-s.github.io). See [THIRD_PARTY.md](THIRD_PARTY.md) for asset attribution.

## Content

- `_includes/academic-profile.html`: biography, portrait, and profile links.
- `_includes/academic-news.html`: dated updates.
- `_includes/academic-publications.html`: publications, authors, and resource links. When adding papers, update the topic counts in the filter buttons.
- `_includes/academic-experience.html`: internships and education, shared by the homepage and `/experience/`.
- `_includes/academic-research-projects.html`: research project details, shared by both pages.
- `_layouts/academic.html`: navigation, metadata, and footer.
- `assets/css/academic.css`: desktop/mobile layouts and light/dark themes.
- `_config.yml`: site URL, author, email, and repository settings.
- `_data/organizations.yml` and `images/institutions/`: school and company logos.
- `images/papers/`: publication project logos and figures, with sources in `THIRD_PARTY.md`.

## Local preview

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Open `http://127.0.0.1:4000`. To build without serving:

```sh
bundle exec jekyll build
```

The production URL remains `https://anruihe.github.io`; no custom domain is configured. Publish through the existing GitHub Pages setup for `anruihe/anruihe.github.io`.

The page includes persistent light/dark mode, section navigation, publication topic filters, native expandable news and experience details, and reduced-motion support. Fonts, scripts, the portrait, and the landscape image are served locally. Content remains readable with JavaScript disabled.

The template migration is based on `origin/main` at `b90e597` (December 13, 2026), including the latest MRBench publication and project details, the survey's arXiv link, and the updated Alibaba internship dates. The upstream MRBench demo video and its playback script are retained.
