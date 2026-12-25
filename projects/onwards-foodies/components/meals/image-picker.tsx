"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import classes from "./image-picker.module.css";

type ImagePickerProps = {
  label: string;
  // Used as the input's id and as its key in the submitted FormData.
  name: string;
};

export default function ImagePicker({ label, name }: ImagePickerProps) {
  // The preview as a data URL, or undefined until the user picks an image.
  const [pickedImage, setPickedImage] = useState<string>();
  const imageInput = useRef<HTMLInputElement>(null);

  function handlePickClick() {
    imageInput.current?.click();
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    // Cancelling the file dialog can clear the input, so clear the preview too.
    if (!file) {
      setPickedImage(undefined);
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      // The type also allows ArrayBuffer and null, but readAsDataURL gives a
      // string.
      if (typeof fileReader.result === "string") {
        setPickedImage(fileReader.result);
      }
    };

    fileReader.readAsDataURL(file);
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>No image picked yet.</p>}
          {pickedImage && (
            <Image
              src={pickedImage}
              alt="The image selected by the user."
              fill
            />
          )}
        </div>
        <input
          className={classes.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={imageInput}
          onChange={handleImageChange}
          required
        />
        <button
          className={classes.button}
          type="button"
          onClick={handlePickClick}
        >
          Pick an Image
        </button>
      </div>
    </div>
  );
}
