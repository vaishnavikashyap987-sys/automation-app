import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Highlight from '@tiptap/extension-highlight';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import FontFamily from '@tiptap/extension-font-family';
import TextAlign from '@tiptap/extension-text-align';
import { 
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, 
  List, ListOrdered, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Quote, Code, Undo, Redo, Type, Paintbrush, Link as LinkIcon
} from 'lucide-react';

const RichTextEditor = ({ content, onChange, placeholder = 'Write email...' }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Color,
      FontFamily,
      Link.configure({
        openOnClick: false,
      }),
      Image.configure({
        allowBase64: true,
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert max-w-none focus:outline-none min-h-[160px] p-3 text-sm overflow-y-auto',
      },
    },
  });

  // Keep editor content in sync with external value change (e.g. signature insertion or load draft)
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || '');
    }
  }, [content, editor]);

  if (!editor) {
    return null;
  }

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL:', previousUrl);
    
    // cancelled
    if (url === null) {
      return;
    }

    // empty
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    // update link
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden flex flex-col bg-white dark:bg-gray-800">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('bold') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Bold"
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('italic') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Italic"
        >
          <Italic size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('underline') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Underline"
        >
          <UnderlineIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('strike') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Strikethrough"
        >
          <Strikethrough size={16} />
        </button>

        <span className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1"></span>

        {/* Font Families */}
        <select
          onChange={e => editor.chain().focus().setFontFamily(e.target.value).run()}
          className="bg-transparent text-xs text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded px-1 py-0.5 focus:outline-none"
          title="Font Family"
        >
          <option value="Inter">Sans-Serif</option>
          <option value="Georgia">Serif</option>
          <option value="monospace">Monospace</option>
        </select>

        {/* Colors */}
        <select
          onChange={e => editor.chain().focus().setColor(e.target.value).run()}
          className="bg-transparent text-xs text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded px-1 py-0.5 focus:outline-none"
          title="Text Color"
        >
          <option value="#1f1f1f">Black</option>
          <option value="#1a73e8">Blue</option>
          <option value="#ea4335">Red</option>
          <option value="#34a853">Green</option>
          <option value="#f59e0b">Yellow</option>
        </select>

        {/* Highlight */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHighlight({ color: '#fffae0' }).run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('highlight') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Highlight Yellow"
        >
          <Paintbrush size={16} />
        </button>

        <span className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1"></span>

        {/* Alignment */}
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'left' }) ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Align Left"
        >
          <AlignLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'center' }) ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Align Center"
        >
          <AlignCenter size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'right' }) ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Align Right"
        >
          <AlignRight size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'justify' }) ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Align Justify"
        >
          <AlignJustify size={16} />
        </button>

        <span className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1"></span>

        {/* Lists */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('bulletList') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Bullet List"
        >
          <List size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('orderedList') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Numbered List"
        >
          <ListOrdered size={16} />
        </button>

        <span className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1"></span>

        {/* Link / Quote / Code */}
        <button
          type="button"
          onClick={setLink}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('link') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Insert Link"
        >
          <LinkIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('blockquote') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Blockquote"
        >
          <Quote size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('codeBlock') ? 'bg-gray-200 dark:bg-gray-700 text-gmail-blue' : 'text-gray-600 dark:text-gray-300'}`}
          title="Code Block"
        >
          <Code size={16} />
        </button>

        <span className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1 ml-auto"></span>

        {/* Undo / Redo */}
        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
          title="Undo"
        >
          <Undo size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
          title="Redo"
        >
          <Redo size={16} />
        </button>
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 bg-white dark:bg-gray-800 focus-within:ring-2 focus-within:ring-gmail-blue/20">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default RichTextEditor;
