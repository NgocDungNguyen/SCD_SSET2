# QA notes

- Presentation order: 82 slides, one corresponding to each of the 73 PowerPoint source slides, plus nine added presentation pages.
- Headless Chromium visual inspection: 82 captured slide states across two passes. Restricted browser policies blocked local navigation, so the DOM was tested using an inline document and embedded local image assets. Fullscreen and actual GitHub Pages deployment could not be tested in this environment.
- Interactive tests: world map navigation to the Learning chapter (slide 21), program year focus, image focus and Escape, advice reveal (3 locked items to 2). No JavaScript errors in the final targeted test.
- MP4 media: ffprobe recognized all 17 local clips as H.264. Large legacy clips were represented by posters during the inline visual tests; end-to-end playback with actual network delivery was not tested.
- All explicit source image, video and font asset paths checked; no missing files.
- No single file exceeds 14 MB.
