import { useRef } from "react";
import { Tldraw, Editor, TLImageAsset, TLAssetId } from "tldraw";
import "tldraw/tldraw.css";
import "./App.css";

function App() {
  const editorRef = useRef<Editor | null>(null);

  const handleMount = (editor: Editor) => {
    if (editorRef.current) {
      return;
    }

    editorRef.current = editor;

    try {
      // First create an asset for the image
      const crossOriginAssetId = "asset:-1545021009" as TLAssetId;
      // Create the asset record
      const crossOriginAsset: TLImageAsset = {
        id: crossOriginAssetId,
        type: "image" as const,
        typeName: "asset" as const,
        props: {
          name: "cross-origin.png",
          src: "http://localhost:8080/image/cross-origin.png",
          w: 300,
          h: 200,
          mimeType: "image/png",
          isAnimated: true,
          fileSize: 53064,
        },
        meta: {},
      };

      const normalAssetId = "asset:-1545021010" as TLAssetId;
      const normalAsset: TLImageAsset = {
        id: normalAssetId,
        type: "image" as const,
        typeName: "asset" as const,
        props: {
          name: "normal.png",
          src: "http://localhost:8080/image/normal.png",
          w: 300,
          h: 200,
          mimeType: "image/png",
          isAnimated: false,
          fileSize: 53064,
        },
        meta: {},
      };

      // Add the asset to the store
      editor.createAssets([crossOriginAsset, normalAsset]);

      // Now create the image shape that references the asset
      editor.createShape({
        type: "image",
        x: 100,
        y: 100,
        props: {
          w: 300,
          h: 200,
          assetId: crossOriginAssetId,
          url: "",
          crop: null,
          flipX: false,
          flipY: false,
          altText: "",
          playing: true,
        },
      });

      editor.createShape({
        type: "image",
        x: 450,
        y: 100,
        props: {
          w: 300,
          h: 200,
          assetId: normalAssetId,
          url: "",
          crop: null,
          flipX: false,
          flipY: false,
          altText: "",
          playing: true,
        },
      });
    } catch (error) {
      console.error("Failed to create image shape:", error);
    }
  };

  const handleExportImage = async () => {
    if (!editorRef.current) {
      console.error("Editor not available");
      return;
    }

    try {
      // Get all shape IDs from the current page
      const shapeIds = editorRef.current.getCurrentPageShapeIds();

      if (shapeIds.size === 0) {
        console.log("No shapes on canvas");
        return;
      }

      // Use toImage() method to export as PNG
      const result = await editorRef.current.toImage([...shapeIds], {
        format: "png",
        background: false,
        scale: 1,
      });

      if (result && result.blob) {
        // Create download link for the PNG
        const url = URL.createObjectURL(result.blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "tldraw-export.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        console.log("Image exported successfully as PNG");
      }
    } catch (error) {
      console.error("Failed to export image:", error);
    }
  };

  return (
    <div className="App" style={{ height: "100vh", width: "100vw" }}>
      <div style={{ position: "absolute", top: 10, left: 10, zIndex: 1000 }}>
        <button
          onClick={handleExportImage}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Export Image
        </button>
      </div>
      <Tldraw onMount={handleMount} />
    </div>
  );
}

export default App;
