import styled from "styled-components";

export const H1=styled.h1`
    font-family: roboto;
`

export const InputContainer=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 64px 16px 0 16px;
    max-width: 600px;
    margin: 0 auto;
`
export const StyledInput= styled.input`
    width: 100%;
    border: 1px solid black;
    font-size: 24px;
    height: 20px;
    padding: 20px;
    background: #fff;
`
export const ResultDiv= styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: 400px;
    overflow-y: auto;
    &::-webkit-scrollbar {
    display: none;
    background: #fff;
  }
`
export const Item = styled.p`
    margin: 0;
    padding: 10px 20px;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
        background-color: #f0f0f0;
        color: #000;
    }
    background: ${({ $active }) => ($active ? "#f0f0f0" : "#fff")};
`;
