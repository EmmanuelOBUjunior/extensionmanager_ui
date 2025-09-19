import { memo, useCallback } from "react";
import type { Extension } from "../../types/types";
import { Avatar, Button, Card, ConfigProvider, Switch } from "antd";
import { useDispatch } from "react-redux";
import { removeExtension, toggleActive } from "../../store/extensionSlice";
import "./ExtensionCard.css";

interface ExtensionCardProps {
  extension: Extension;
}
const ExtensionCard: React.FC<ExtensionCardProps> = memo(({ extension }) => {
  const dispatch = useDispatch();
  console.log(extension.logo);
  const handleRemoveExtension = useCallback(() => {
    dispatch(removeExtension(extension.name));
  }, [extension.name, dispatch]);

  const handleToggle = useCallback(
    (checked: boolean) => {
      dispatch(toggleActive({ name: extension.name, checked }));
    },
    [dispatch, extension.name]
  );
  return (
    <Card className="extension-card">
      <Card.Meta
        avatar={
          <Avatar
            src={extension.logo}
            alt={`${extension.name} logo`}
            shape="square"
            size="large"
          />
        }
        title={extension.name}
        className="ant-meta-data"
        description={
          <p className="extension-description">{extension.description}</p>
        }
      />
      <div className="extension-actions">
        <ConfigProvider>
          <Button
            type="default"
            className="remove-btn"
            onClick={handleRemoveExtension}
          >
            Remove
          </Button>
        </ConfigProvider>
        <Switch
          checked={extension.isActive}
          onChange={handleToggle}
          aria-label={`Toggle ${extension.name}`}
        />
      </div>
    </Card>
  );
});

ExtensionCard.displayName = "ExtensionCard";

export default ExtensionCard;
