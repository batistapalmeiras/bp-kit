// React
import React from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { ArrowLeft } from 'lucide-react';
// Local
import { Back, Heading, Row, Subtitle, Title, Titles, Wrapper } from './styles';

export interface PageHeaderProps {
  title: string;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  back?: boolean;
  action?: React.ReactNode;
  actionAlign?: 'center' | 'end';
  compact?: boolean;
}

export function PageHeader({ title, subtitle, icon, back, action, actionAlign = 'center', compact = false }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <Wrapper $compact={compact}>
      {back && (
        <Back type="button" $compact={compact} onClick={() => navigate(-1)} aria-label="Voltar">
          <ArrowLeft size={20} />
        </Back>
      )}
      <Row $actionAlign={actionAlign}>
        <Heading>
          {icon}
          <Titles>
            <Title $compact={compact}>{title}</Title>
            {subtitle && <Subtitle $compact={compact}>{subtitle}</Subtitle>}
          </Titles>
        </Heading>
        {action && <div>{action}</div>}
      </Row>
    </Wrapper>
  );
}
