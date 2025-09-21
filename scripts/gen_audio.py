#!/usr/bin/env python3

import argparse
import os
import re
from piper import PiperVoice
from pydub import AudioSegment
import tempfile

def generate_audio(text_file, output_dir, voice_model_path, speaker_id=None):
    """
    Gera áudio a partir de um arquivo de texto usando Piper TTS.
    """
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # Carrega o modelo de voz do Piper TTS
    model_file = voice_model_path
    config_file = voice_model_path.replace(".onnx", ".onnx.json")

    if not os.path.exists(model_file) or not os.path.exists(config_file):
        print(f"Erro: Arquivo de modelo ({model_file}) ou configuração ({config_file}) não encontrado.")
        return []

    voice = PiperVoice.load(model_file, config_file)

    with open(text_file, 'r', encoding='utf-8') as f:
        script_content = f.read()

    # Remover formatação Markdown básica (cabeçalhos, negrito, itálico, etc.)
    clean_text = re.sub(r'#+\s*', '', script_content)
    clean_text = re.sub(r'\*\*|__', '', clean_text)
    clean_text = re.sub(r'\*|_', '', clean_text)
    clean_text = re.sub(r'\[.*?\]\(.*?\)', '', clean_text)

    # Dividir o texto em frases para melhor qualidade de áudio
    sentences = re.split(r'(?<=[.!?])\s+', clean_text)

    audio_segments = []
    for i, sentence in enumerate(sentences):
        if not sentence.strip():
            continue
        output_audio_path = os.path.join(output_dir, f"audio_part_{i:03d}.wav")
        print(f"Gerando áudio para a frase {i+1}: {sentence[:50]}...")
        
        # Gera o áudio usando Piper TTS
        with open(output_audio_path, 'wb') as wav_file:
            voice.synthesize(sentence, wav_file)
        
        audio_segments.append(AudioSegment.from_wav(output_audio_path))

    # Concatenar todos os segmentos de áudio em um único arquivo
    if audio_segments:
        final_audio = audio_segments[0]
        for segment in audio_segments[1:]:
            final_audio += segment
        final_output_path = os.path.join(output_dir, "final_narration.wav")
        final_audio.export(final_output_path, format="wav")
        print(f"Áudio final concatenado salvo em: {final_output_path}")
        return [final_output_path]
    
    print(f"Nenhum áudio gerado.")
    return []

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Gera áudio a partir de um arquivo de texto Markdown usando Piper TTS.")
    parser.add_argument("text_file", help="Caminho para o arquivo de texto Markdown de entrada.")
    parser.add_argument("--output_dir", default="./audio", help="Diretório para salvar os arquivos de áudio gerados.")
    parser.add_argument("--voice_model_path", required=True, help="Caminho para o arquivo .onnx do modelo de voz do Piper TTS.")
    parser.add_argument("--speaker_id", type=int, help="ID do locutor, se o modelo for multi-locutor.")

    args = parser.parse_args()

    generate_audio(args.text_file, args.output_dir, args.voice_model_path, args.speaker_id)

