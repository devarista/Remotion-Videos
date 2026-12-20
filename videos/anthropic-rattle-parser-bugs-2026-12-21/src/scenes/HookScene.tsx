import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Hook scene scaffold. Replace with the approved beat's visual. */
export const HookScene: FC = () => {
  return (
    <Layout beatIndex={0}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Hook scene scaffold
      </div>
    </Layout>
  );
};
