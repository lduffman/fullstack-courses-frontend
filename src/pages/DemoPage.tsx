import { type FunctionComponent, useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ParentComponent from "@/components/examples/ImperativeHandleHookParentComponent";
import ExampleFormComponent from "@/components/examples/ExampleFormComponent";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/redux.hooks";
import { changeExampleField } from "@/store/slices/example.slice";
import { useGetHelloQuery, useLazyGetHelloQuery } from "@/store/api/greetings.api";


const DemoPage: FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const { state } = useLocation() as { state: { from?: string } };
  const params = useParams();

  // Get global state by our redux hook useAppSelector
  const globalExampleState = useAppSelector((state) => state.example.exampleField);
  const { data: getHelloWorldData, error } = useGetHelloQuery();
  const [getHelloWorlLazy, { data: getHelloWorlDataLazy, error: errorLazy, isLoading }] = useLazyGetHelloQuery();

  const [localExampleState, setLocalExampleState] = useState('This is local state');

  const [counter, incrementCounter] = useState(0);
  const [counter2, incrementCounter2] = useState(0);

  const counterMemo = useMemo(() => {
    return counter + counter2;
  }, [counter, counter2]);

  const resetCounters = () => {
    incrementCounter(0);
    incrementCounter2(0);
  };

  const changeExampleCb = useCallback(() => {
    console.log("Change global state");
    dispatch(changeExampleField(localExampleState))
  }, [dispatch, localExampleState]);

  useEffect(() => {
    console.log('DemoPage mounted :', state);
    console.log('Params:', params);
    if (state?.from) {
      console.log(`From: ${state.from}`);
    }
  }, [state, params]);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1>This is DemoPage</h1>
      <div className="flex flex-row flex-wrap space-x-4 my-4 gap-4">
        {/* A box for every exercices with max width of 20rem */}
        <div className="container max-w-[20rem] mx-auto my-8 p-4 border rounded shadow">
          <h4 className="text-2xl font-bold mb-4">Example: Manage Local State</h4>
          <div className="flex flex-col items-center">
            <div className="flex flex-row gap-4 mb-4">
              <Button onClick={() => incrementCounter(counter + 1)}>Incr Counter 1</Button>
              <Button onClick={() => incrementCounter2(counter2 + 1)}>Incr Counter 2</Button>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <span>Counter 1: {counter}</span>
              <span>Counter 2: {counter2}</span>
              <span>Counter memo addition: {counterMemo}</span>
              <Button onClick={resetCounters}>Reset Counters</Button>
            </div>
          </div>
        </div>

        <div className="container max-w-[20rem] mx-auto my-8 p-4 border rounded shadow">
          <h4 className="text-2xl font-bold mb-4">Example: useRef</h4>
          <ParentComponent />
        </div>

        <div className="container max-w-[20rem] mx-auto my-8 p-4 border rounded shadow">
          <h4 className="text-2xl font-bold mb-4">Example: React-Hook-Form & Zod</h4>
          <ExampleFormComponent />
        </div>

        <div className="container max-w-[20rem] mx-auto my-8 p-4 border rounded shadow">
          <h4 className="text-2xl font-bold mb-4">Example: Redux State</h4>
          <div className="flex flex-col items-center mb-4">
            <span>Local State: {localExampleState}</span>
            <span>Global State: {globalExampleState}</span>
          </div>
          <Input value={localExampleState} onChange={(e) => setLocalExampleState(e.target.value)} />
          <Button className="mt-2" onClick={changeExampleCb}>Change global state</Button>
        </div>

        <div className="container max-w-[20rem] mx-auto my-8 p-4 border rounded shadow">
          <h4 className="text-2xl font-bold mb-4">Example: Async call</h4>
          <div className="flex flex-col items-center">
            {getHelloWorldData && <span>Data: {getHelloWorldData.response ?? undefined}</span>}
            {error && 'status' in error && <span>Status: {error.status}</span>} {error && 'data' in error && <span>Data: {JSON.stringify(error.data)}</span>}
          </div>
        </div>

        <div className="container max-w-[20rem] mx-auto my-8 p-4 border rounded shadow">
          <h4 className="text-2xl font-bold mb-4">Example: Lazy Async call</h4>
          <div className="flex flex-col items-center">
            <Button onClick={() => getHelloWorlLazy()}>Get Hello World Lazy</Button>
            {isLoading ? <span>Loading...</span>
              : getHelloWorlDataLazy && <span>Data: {getHelloWorlDataLazy.response ?? undefined}</span>
            }
            {errorLazy && 'status' in errorLazy && <span>Status: {errorLazy.status}</span>} {errorLazy && 'data' in errorLazy && <span>Data: {JSON.stringify(errorLazy.data)}</span>}
          </div>
        </div>
      </div>



      {/* <div style={{display: 'flex', flexDirection: 'column', border: '1px solid var(--gray-dark)', margin: '2rem'}}>
                <h1>Async call to /hello-world</h1>
                <br/>
                <div style={{display: 'flex', flexDirection: 'row', gap: '1rem'}}>
                    {getHelloWorldData && <div>Data: {getHelloWorldData.response ?? undefined}</div>}
                    {error && 'status' in error && error.status} {error && 'data' in error && JSON.stringify(error.data)}
                </div>
            </div> */}

      {/* <div style={{display: 'flex', flexDirection: 'column', border: '1px solid var(--gray-dark)', margin: '2rem'}}>
                <h1>Async call to /hello-world controlled</h1>
                <br/>
                <div style={{display: 'flex', flexDirection: 'row', gap: '1rem'}}>
                    <Button onClick={getHelloWorldCb}>Get Hello World</Button>
                    <Button onClick={getHelloWorld2}>Get Hello World 2</Button>
                </div>
            </div> */}

      {/* <div>
                <Button onClick={() => dispatch(addToast({ id: uid(7), message: 'Test', type: 'success'}))}>Show toast</Button>
            </div> */}
      {/* </div> */}

    </div>

  );
};

export default DemoPage;