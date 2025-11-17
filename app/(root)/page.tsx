import React from 'react';
import {Button} from "@/components/ui/button";
import Layout from "@/app/(root)/Layout";
// You'll need to import Button from wherever it's defined, for example:
// import { Button } from '@/components/ui/button'; // if using shadcn/ui
// import { Button } from 'some-ui-library';

const Home: React.FC = () => {
    return (
        <Layout>

        <div className="flex justify-center items-center h-screen">
            <Button>Click Me</Button>
        </div>
        </Layout>
    );
};

export default Home;