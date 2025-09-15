import { createContext, useState } from "react";

export const UploadContext = createContext();

export function UploadProvider({ children }) {
  const [files, setFiles] = useState([]);

  const addFiles = (newFiles) => {
    const fileObjs = Array.from(newFiles).map((file) => ({
      name: file.name,
      status: "Uploading",
    }));

    setFiles((prev) => [...prev, ...fileObjs]);

    fileObjs.forEach((file, index) => {
      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.name === file.name
              ? { ...f, status: Math.random() > 0.2 ? "Success" : "Error" }
              : f
          )
        );
      }, 2000 + index * 1000);
    });
  };

  return (
    <UploadContext.Provider value={{ files, addFiles }}>
      {children}
    </UploadContext.Provider>
  );
}
