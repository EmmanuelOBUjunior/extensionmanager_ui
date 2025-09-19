import { memo, useCallback } from "react";
import type { Extension } from "../../types/types";
import { Avatar, Button, Card, ConfigProvider, Switch } from "antd";
import { useDispatch } from "react-redux";
import { removeExtension, toggleActive } from "../../store/extensionSlice";
import "./ExtensionCard.css";

interface ExtensionCardProps {
  extension: Extension;
  lightTheme?: boolean;
}
const ExtensionCard: React.FC<ExtensionCardProps> = memo(
  ({ extension, lightTheme }) => {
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
          <ConfigProvider
            theme={{
              inherit: false,
              components: {
                Button: {
                  defaultBg: lightTheme ? "hsl(200, 60%, 99%)": "hsl(226, 25%, 17%)",
                  colorText: lightTheme ? "hsl(227, 75%, 14%)":"hsl(200, 60%, 99%)",
                  colorBorderBg: lightTheme ? "red":"blue",
                  defaultHoverBg: lightTheme
                    ? "hsl(3, 77%, 44%)"
                    : "hsl(3, 71%, 56%)",
                  defaultHoverBorderColor: "transparent",
                  defaultHoverColor: lightTheme
                    ? "hsl(200, 60%, 99%)"
                    : "hsl(227, 75%, 14%)",
                },
              },
            }}
          >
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
  }
);

ExtensionCard.displayName = "ExtensionCard";

export default ExtensionCard;
