const fs = require('fs');
const path = require('path');

function findFiles(dir, pattern, results = []) {
    try {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory() && !fullPath.includes('node_modules') && !fullPath.includes('.git')) {
                findFiles(fullPath, pattern, results);
            } else if (entry.isFile() && pattern.test(entry.name)) {
                results.push(fullPath);
            }
        }
    } catch (e) { }
    return results;
}

const dirs = ['src/_components', 'src/app'];
const tsxFiles = [];
for (const dir of dirs) {
    findFiles(dir, /\.tsx$/, tsxFiles);
}

const suspicious = [];

for (const file of tsxFiles) {
    try {
        const content = fs.readFileSync(file, 'utf8');
        const lines = content.split('\n');

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();

            // Skip comments
            if (trimmed.startsWith('//') || trimmed.startsWith('*')) continue;

            // Look for .map( calls
            const mapMatch = trimmed.match(/\.map\s*\(/);
            if (!mapMatch) continue;

            // The map line must contain JSX rendering patterns:
            // 1. Line with .map( ending with ( and next lines have JSX
            // 2. Line with .map( and => and then JSX
            // 3. Line that is inside JSX expression {}

            const firstLineEndsOpen = trimmed.endsWith('(') || trimmed.endsWith('=>') || trimmed.endsWith('=>(') || trimmed.endsWith('=>{');
            const hasArrow = trimmed.includes('=>');
            const startsWithBrace = trimmed.startsWith('{');
            const containsReturn = trimmed.includes('return') || trimmed.includes('return (') || trimmed.includes('return <');
            const startsWithParenAndMap = trimmed.startsWith('(') || trimmed.startsWith('{');

            // Check if this is clearly a data transformation (const X = ...map) vs rendering
            const isDataTransform = /^(const|let|var)\s+\w+\s*=/.test(trimmed) &&
                !trimmed.includes('return') &&
                !firstLineEndsOpen;

            // It's a render map if: inside JSX, or returns JSX, or ends with ( indicating multi-line JSX
            const isRenderCandidate =
                startsWithBrace || // {data.map(
                containsReturn || // .map(x => return <
                hasArrow && firstLineEndsOpen || // .map(x => (
                hasArrow && /=>\s*</.test(trimmed) || // .map(x => <
                trimmed.startsWith('}') || // continuation from previous
                trimmed.includes('))'); // closing pattern

            if (!isRenderCandidate || isDataTransform) continue;

            // Look at a wide window for key presence (up to 50 lines)
            const blockEnd = Math.min(i + 50, lines.length);
            const blockLines = lines.slice(i, blockEnd);
            const block = blockLines.join('\n');

            // Find where map callback starts and check for JSX return
            const mapIdx = trimmed.indexOf('.map(');
            const afterMap = block.substring(trimmed.indexOf('.map('));

            // Must have => and then < (JSX tag) somewhere in the callback
            // Exclude cases where < is in a string or comment
            if (!afterMap.includes('=>')) continue;

            // Check if the map actually renders JSX (has <tag> pattern after =>)
            const jsxAfterArrow = afterMap.match(/=>[\s\S]*?<([A-Z][a-zA-Z0-9]*)/);
            if (!jsxAfterArrow) continue;

            const renderedTag = jsxAfterArrow[1];

            // Skip Option/MenuItem which don't require keys in Joy UI Selects
            if (renderedTag === 'Option' || renderedTag === 'MenuItem') continue;

            // Check for key prop in entire block
            let hasKey = false;
            for (let j = i; j < blockEnd; j++) {
                const l = lines[j];
                if (l.includes('key=') || l.includes('key =') || l.includes('key {')) {
                    hasKey = true;
                    break;
                }
            }

            if (!hasKey) {
                // Extract more context
                const contextLines = blockLines.slice(0, Math.min(12, blockLines.length));
                const context = contextLines.map(l => l.trim()).join(' ').substring(0, 200);

                suspicious.push({
                    file: file.replace(/\\/g, '/'),
                    line: i + 1,
                    tag: renderedTag,
                    code: trimmed.substring(0, 100),
                    context: context
                });
            }
        }
    } catch (e) { }
}

console.log('\n=== CONFIRMED JSX-RENDERING MAP CALLS WITHOUT KEY PROP ===');
console.log('Total found:', suspicious.length);
console.log('');

// Group by tag for summary
const tagCounts = {};
for (const s of suspicious) {
    tagCounts[s.tag] = (tagCounts[s.tag] || 0) + 1;
}

console.log('--- By component type ---');
for (const [tag, count] of Object.entries(tagCounts).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${tag}: ${count}`);
}
console.log('');

console.log('--- Detailed list ---');
for (const s of suspicious) {
    console.log(`\n${s.file}:${s.line}`);
    console.log(`  Tag: <${s.tag}>`);
    console.log(`  Code: ${s.code.substring(0, 120)}`);
    console.log(`  Context: ${s.context.substring(0, 150)}`);
}