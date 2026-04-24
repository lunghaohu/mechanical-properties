# Mechanical Properties Database

This project is a static website for browsing mechanical properties of materials and previewing representative stress-strain curves.

## Public GitHub Pages URL

After publishing with GitHub Pages, the public URL will usually be:

`https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

Example HTML link:

```html
<a href="https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/" target="_blank" rel="noopener noreferrer">
  Mechanical Properties Database
</a>
```

## Files

- `index.html` - main page
- `styles.css` - page styling
- `app.js` - search, filtering, modal flow, and curve rendering
- `materials-db.js` - materials catalog data

## Publish With GitHub Pages

1. Create a GitHub repository.
2. Upload these files to the root of that repository.
3. In GitHub, open `Settings` -> `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch and the `/ (root)` folder.
6. Save the settings and wait for GitHub Pages to publish.

## Notes

- `.nojekyll` is included so GitHub Pages serves the site as a plain static project.
- All asset paths are relative, so the site is ready to work from a repository subpath.
