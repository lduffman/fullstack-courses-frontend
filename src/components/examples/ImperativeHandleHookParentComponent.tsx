import { type FunctionComponent, forwardRef, useImperativeHandle, useRef } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

type ChildComponentProps = {
    name: string;
};

type ChildComponentRefProps = {
    focus: () => void;
};

const ChildComponent = forwardRef<ChildComponentRefProps, ChildComponentProps>((props, ref) => {
        
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => ({
        focus: () => {
            console.log('focus called');
            if (inputRef.current) {
                inputRef.current.focus();
            }
        }
    }));

    return (
        <Input ref={inputRef} readOnly type="text" value={props.name} />
    );
});

const ParentComponent: FunctionComponent = () => {
    
    const childRef = useRef<ChildComponentRefProps>(null);

    const onPressFocusChild = () => {
        if (childRef.current) {
            childRef.current.focus()
        }
    };

    return (
        <div className='flex flex items-center justify-center p-4 gap-4'>
            <ChildComponent ref={childRef} name={"John Doe"} />
            <Button onClick={() => onPressFocusChild()}>
                Focus input
            </Button>
        </div>
    );
};

export default ParentComponent;