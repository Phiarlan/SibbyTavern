// Collapsible code blocks: wraps <pre> blocks with a toggle header.
// Auto-collapses blocks over the line/char thresholds; per-block toggles and the /codes-collapse and /codes-expand commands are session-scoped.
const CODEBLOCK_COLLAPSE_LINES = 12;  // Auto-collapse blocks longer than this. 0 = collapse all.
const CODEBLOCK_COLLAPSE_CHARS = 800; // Secondary char threshold for long single lines.

/** Remembers user toggles for the current chat session (key: "mesId:blockIndex"). */
const codeBlockCollapseOverrides = new Map();
/** Session-wide default set by the slash commands. null = use thresholds, 'collapsed'/'open' = force. */
let codeBlockCollapseGlobal = null;

/** Clears session state. Registered on CHAT_CHANGED by script.js (kept here to keep this module acyclic). */
export function resetCodeBlockCollapseState() {
    codeBlockCollapseOverrides.clear();
    codeBlockCollapseGlobal = null;
}

export function wrapCollapsibleCodeBlocks(html, messageId = -1) {
    if (typeof html !== 'string' || !html.includes('<pre')) {
        return html;
    }

    const doc = new DOMParser().parseFromString(html, 'text/html');
    const pres = [...doc.body.querySelectorAll('pre')];
    if (!pres.length) {
        return html;
    }

    pres.forEach((pre, index) => {
        const text = (pre.textContent ?? '').replace(/\n$/, '');
        const lineCount = text.split('\n').length;
        const charCount = text.length;

        const wrapper = doc.createElement('div');
        wrapper.className = 'st-codeblock';
        wrapper.dataset.mesId = String(messageId);
        wrapper.dataset.blockIndex = String(index);

        // Priority: per-block user toggle > slash-command default > size thresholds
        const override = messageId >= 0
            ? codeBlockCollapseOverrides.get(`${messageId}:${index}`) : undefined;
        let collapsed;
        if (override !== undefined) {
            collapsed = override === 'collapsed';
        } else if (codeBlockCollapseGlobal !== null) {
            collapsed = codeBlockCollapseGlobal === 'collapsed';
        } else {
            collapsed = lineCount > CODEBLOCK_COLLAPSE_LINES || charCount > CODEBLOCK_COLLAPSE_CHARS;
        }
        wrapper.dataset.collapsed = String(collapsed);

        const header = doc.createElement('div');
        header.className = 'st-codeblock-header';
        header.title = collapsed ? 'Expand code block' : 'Collapse code block';

        const codeEl = pre.querySelector('code');
        const langClass = codeEl
            ? [...codeEl.classList].find(c => c.startsWith('language-')) : undefined;
        const label = doc.createElement('span');
        label.className = 'st-codeblock-label';
        label.textContent = langClass ? langClass.replace('language-', '') : 'code';
        const meta = doc.createElement('span');
        meta.className = 'st-codeblock-meta';
        meta.textContent = `${lineCount} lines`;
        const chevron = doc.createElement('span');
        chevron.className = 'st-codeblock-toggle';
        chevron.textContent = '▸';

        header.append(label, meta, chevron);
        pre.replaceWith(wrapper);
        wrapper.append(header, pre);
    });

    return doc.body.innerHTML;
}

// Delegated toggle. Survives re-renders, works on old messages too.
$(document).on('click', '.st-codeblock-header', function () {
    const $block = $(this).closest('.st-codeblock');
    const collapsed = $block.attr('data-collapsed') === 'true';
    $block.attr('data-collapsed', collapsed ? 'false' : 'true');
    $(this).attr('title', collapsed ? 'Collapse code block' : 'Expand code block');

    const mesId = Number($block.attr('data-mes-id'));
    const blockIndex = Number($block.attr('data-block-index'));
    if (Number.isInteger(mesId) && mesId >= 0 && Number.isInteger(blockIndex)) {
        codeBlockCollapseOverrides.set(`${mesId}:${blockIndex}`, collapsed ? 'open' : 'collapsed');
    }
});

/** Collapses/expands every code block in the chat. Returns the number of blocks affected. */
function setAllCodeBlocksCollapsed(collapsed) {
    const $blocks = $('#chat .st-codeblock');
    $blocks.attr('data-collapsed', String(collapsed));
    $blocks.find('.st-codeblock-header')
        .attr('title', collapsed ? 'Expand code block' : 'Collapse code block');
    codeBlockCollapseOverrides.clear();
    codeBlockCollapseGlobal = collapsed ? 'collapsed' : 'open';
    return $blocks.length;
}

// Slash commands
(async () => {
    try {
        const { SlashCommandParser } = await import('./slash-commands/SlashCommandParser.js');
        const { SlashCommand } = await import('./slash-commands/SlashCommand.js');
        SlashCommandParser.addCommandObject(SlashCommand.fromProps({
            name: 'codes-collapse',
            callback: async () => {
                const count = setAllCodeBlocksCollapsed(true);
                toastr.info(count > 0
                    ? `Collapsed ${count} code block${count === 1 ? '' : 's'}.`
                    : 'No code blocks found in the chat.');
                return '';
            },
            helpString: 'Collapses all code blocks in the current chat.',
        }));
        SlashCommandParser.addCommandObject(SlashCommand.fromProps({
            name: 'codes-expand',
            callback: async () => {
                const count = setAllCodeBlocksCollapsed(false);
                toastr.info(count > 0
                    ? `Expanded ${count} code block${count === 1 ? '' : 's'}.`
                    : 'No code blocks found in the chat.');
                return '';
            },
            helpString: 'Expands all code blocks in the current chat.',
        }));
    } catch (err) {
        console.warn('Collapsible code blocks: could not register /codes-collapse and /codes-expand (the collapse feature itself still works).', err);
    }
})();

// Styles
$('<style id="st-codeblock-style">').text(`
    .st-codeblock {
        margin: 8px 0;
        border: 1px solid var(--SmartThemeQuoteColor, #666);
        border-radius: 8px;
        overflow: hidden;
    }
    .st-codeblock-header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 10px;
        cursor: pointer;
        user-select: none;
        font-size: 0.85em;
        opacity: 0.75;
        background: var(--SmartThemeBlurTintColor, rgba(128, 128, 128, 0.15));
    }
    .st-codeblock-header:hover { opacity: 1; }
    .st-codeblock-label { font-weight: bold; }
    .st-codeblock-meta { opacity: 0.7; }
    .st-codeblock-toggle {
        margin-left: auto;
        display: inline-block;
        transition: transform 0.15s ease-in-out;
    }
    .st-codeblock[data-collapsed="false"] .st-codeblock-toggle { transform: rotate(90deg); }
    .st-codeblock[data-collapsed="true"] > pre { display: none; }
    .st-codeblock > pre { margin: 0; border-radius: 0; }
`).appendTo('head');
