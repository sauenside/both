import { MediaThumb, type Media } from "@/entities/media";
import { Dropdown, MenuItem, MenuScroll, MenuSeparator } from "@/shared/ui/overlays/dropdown";

type PicturePickerProps = {
  // Галерея товара
  pictures: Media[];
  value: string | null;
  onChange: (pictureId: string | null) => void;
};

// Выбор одного фото из галереи товара, необязательный
export const PicturePicker = ({ pictures, value, onChange }: PicturePickerProps) => (
  <Dropdown
    label={<MediaThumb media={pictures.find((picture) => picture.id === value) ?? null} />}
    variant="compact"
  >
    {(close) => {
      const select = (pictureId: string | null) => {
        onChange(pictureId);
        close();
      };

      return (
        <>
          <MenuItem checked={value === null} onClick={() => select(null)}>
            без своего фото
          </MenuItem>
          <MenuSeparator />
          <MenuScroll>
            {pictures.map((picture, index) => (
              <MenuItem key={picture.id} checked={picture.id === value} onClick={() => select(picture.id)}>
                <MediaThumb media={picture} />
                {`фото ${index + 1}`}
              </MenuItem>
            ))}
          </MenuScroll>
        </>
      );
    }}
  </Dropdown>
);
