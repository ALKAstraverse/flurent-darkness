# Third-party notices

Flurent Darkness is an **integration theme**, not a standalone fork. It requires
[Fluent Flarum](https://github.com/zDaleZ/fluent-flarum), by DaleZ (MIT, copyright
2023 DaleZ). Fluent's implementation and license remain in its Composer package;
they are not copied into this repository. Credit for Fluent's header and responsive
navigation belongs to its upstream author.

Flarum core and the optional extensions are consumed through their public frontend
component/extension APIs. No third-party extension is vendored here. Flarum is MIT
licensed; the pinned tested optional packages listed in `docs/AUDIT.md` declare MIT.

Font Awesome icon **class references** use the forum's existing icon installation.
No Font Awesome font, icon binary, or third-party font is redistributed. No production
logos, avatars, uploaded images, screenshots or archived ChemGio stylesheets are
included. Palette/geometry values are recreated from the current design; the
archived stylesheet was excluded because its redistribution license is unverified.

Build output contains webpack's generated runtime (MIT, webpack contributors).
The license for this runtime is available in the locked webpack npm package.
Development dependencies are downloaded by npm and are not distributed as source.

### Webpack runtime MIT notice

Copyright JS Foundation and other contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the 'Software'), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

This package does not claim authorship of upstream Fluent, Flarum or FoF components.
