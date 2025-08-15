import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';
import { Button } from './Button';

const RichTextEditor: React.FC<{ onSave: (content: string) => void }> = ({ onSave }) => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());
  const toolbarPlugin = createToolbarPlugin();
  const { Toolbar } = toolbarPlugin;

  const saveContent = () => {
    const contentState = editorState.getCurrentContent();
    const rawContentState = JSON.stringify(convertToRaw(contentState));
    onSave(rawContentState);
  };

  return (
    <div className="rich-text-editor">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={setEditorState}
        plugins={[toolbarPlugin]}
      />
      <Button onClick={saveContent} aria-label="Save content">Save</Button>
    </div>
  );
};

export default RichTextEditor;