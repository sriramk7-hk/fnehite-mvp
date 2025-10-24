import { VStack } from "@/components/ui/vstack";
import { Surface } from "@/components/ui/surface";
import { MenuItem } from "./menu-item";
import { Divider } from "@/components/ui/divider";
import type { MenuItemType } from "@/data/profile-menu";

interface MenuListProps {
  items: MenuItemType[];
}

export const MenuList = ({ items }: MenuListProps) => {
  return (
    <Surface className="w-full">
      <VStack>
        {items.map((item, index) => (
          <VStack key={item.id}>
            <MenuItem {...item} />
            {item.dividerAfter && index !== items.length - 1 && (
              <Divider className="my-2" />
            )}
          </VStack>
        ))}
      </VStack>
    </Surface>
  );
};