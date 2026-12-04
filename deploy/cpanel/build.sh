#!/bin/bash
# Builds the static site for cPanel hosting into deploy/cpanel/boxhubb-site.zip (upload and extract in public_html).
set -e
R=/home/claude/boxhubb-website; P=/tmp/claude-0/cpanel-build
rm -rf $P && mkdir -p $P
cd $R && tar --exclude=node_modules --exclude=.next --exclude=.git --exclude=deploy -cf - . | tar -xf - -C $P
cd $P && ln -s $R/node_modules node_modules && rm -rf app/api
cat > next.config.mjs <<'C'
export default { output: "export", trailingSlash: true, images: { unoptimized: true } };
C
NEXT_PUBLIC_SITE_URL=${SITE_URL:-https://boxhubblondon.com} npx next build > build.log 2>&1 || { tail -30 build.log; exit 1; }
cp $R/deploy/cpanel/htaccess out/.htaccess && cp $R/deploy/cpanel/lead.php out/api-lead.php && cp -r $R/deploy/cpanel/crm out/crm
cd out && rm -f $R/deploy/cpanel/boxhubb-site.zip && zip -qr $R/deploy/cpanel/boxhubb-site.zip . -x '*.DS_Store'
echo "pages: $(find . -name index.html | wc -l)  zip: $(du -h $R/deploy/cpanel/boxhubb-site.zip | cut -f1)"
grep -l 'noindex' index.html || echo "home is indexable"
ls sitemap.xml robots.txt 404.html
