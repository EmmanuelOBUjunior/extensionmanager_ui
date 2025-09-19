// components/ExtensionList/ExtensionList.tsx
import React, { useMemo } from 'react';
import { Content } from 'antd/es/layout/layout';
import { Row, Col } from 'antd';
import { useSelector } from 'react-redux';
import { useExtensionFilters } from '../../hooks/useExtensionFilters';
import FilterButtons from '../FilterButtons/FilterButtons';
import ExtensionCard from '../ExtensionCard/ExtensionCard';
import { RootState } from '../../store/store';
import { Extension } from '../../types/extension';
import './ExtensionList.css';

interface ExtensionListProps {
  lightTheme: boolean;
}

const ExtensionList: React.FC<ExtensionListProps> = ({ lightTheme }) => {
  const extensions = useSelector((state: RootState) => state.extensions.extensions);
  const { activeFilter, setActiveFilter, filteredExtensions } = useExtensionFilters(extensions);

  const memoizedExtensions = useMemo(() => 
    filteredExtensions.map((extension: Extension) => (
      <Col key={extension.name} xs={24} md={8}>
        <ExtensionCard extension={extension} />
      </Col>
    )), [filteredExtensions]
  );

  return (
    <Content className="extension-list-content">
      <div className="list-header">
        <h2 className="list-title">Extensions List</h2>
        <FilterButtons 
          activeFilter={activeFilter} 
          onFilterChange={setActiveFilter}
        />
      </div>
      <Row gutter={[16, 16]} justify="start">
        {memoizedExtensions}
      </Row>
    </Content>
  );
};

export default ExtensionList;