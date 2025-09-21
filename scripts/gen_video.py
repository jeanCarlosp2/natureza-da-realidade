#!/usr/bin/env python3

import argparse
import os
import json
from moviepy.editor import ImageSequenceClip, AudioFileClip, CompositeVideoClip, ColorClip
from default_api import media_generate_image

def generate_video(audio_file, text_prompts_file, output_video_path, image_dir, fps=24, aspect_ratio="16:9"):
    """
    Gera um vídeo a partir de um arquivo de áudio e prompts de texto para geração de imagens.
    As imagens serão geradas usando a ferramenta `media_generate_image` e combinadas com o áudio.
    """
    if not os.path.exists(image_dir):
        os.makedirs(image_dir)

    # Carregar prompts de texto
    with open(text_prompts_file, 'r', encoding='utf-8') as f:
        prompts_data = json.load(f)

    # Gerar imagens usando media_generate_image
    generated_image_paths = []
    for i, prompt_entry in enumerate(prompts_data["scenes"]):
        image_prompt = prompt_entry["prompt"]
        image_path = os.path.join(image_dir, f"image_{i:03d}.png")
        print(f"Gerando imagem para: {image_prompt[:50]}... -> {image_path}")
        
        # Chamada para a ferramenta media_generate_image
        # O aspect_ratio da imagem gerada deve ser compatível com o vídeo final.
        # Assumindo que 'landscape' é 16:9, 'portrait' é 9:16, 'square' é 1:1
        # A ferramenta media_generate_image usa 'auto', 'landscape', 'portrait', 'square'
        # Vamos mapear 16:9 para 'landscape', 9:16 para 'portrait', 1:1 para 'square'
        
        mapped_aspect_ratio = 'auto'
        if aspect_ratio == '16:9':
            mapped_aspect_ratio = 'landscape'
        elif aspect_ratio == '9:16':
            mapped_aspect_ratio = 'portrait'
        elif aspect_ratio == '1:1':
            mapped_aspect_ratio = 'square'

        try:
            result = media_generate_image(
                brief=f"Gerando imagem para a cena {i+1}",
                images=[
                    {
                        "path": image_path,
                        "prompt": image_prompt,
                        "aspect_ratio": mapped_aspect_ratio
                    }
                ]
            )
            print(f"Resultado da geração de imagem: {result}")
            # A ferramenta retorna um dicionário com o caminho da imagem gerada
            # Ex: {'media_generate_image_response': {'images': [{'path': '/path/to/image.png'}]}}
            if result and 'media_generate_image_response' in result and result['media_generate_image_response']['images']:
                generated_image_paths.append(result['media_generate_image_response']['images'][0]['path'])
            else:
                print(f"Erro ao gerar imagem para o prompt: {image_prompt}")
        except Exception as e:
            print(f"Exceção ao chamar media_generate_image: {e}")
            # Em caso de falha, podemos usar uma imagem de placeholder ou pular.
            # Por enquanto, vamos pular e continuar com as imagens que foram geradas com sucesso.
            pass

    if not generated_image_paths:
        print("Nenhuma imagem gerada para criar o vídeo.")
        return

    # Carregar o áudio
    audio_clip = AudioFileClip(audio_file)

    # Calcular a duração de cada imagem
    total_duration = audio_clip.duration
    num_images = len(generated_image_paths)
    duration_per_image = total_duration / num_images if num_images > 0 else 0

    if duration_per_image == 0:
        print("Duração do áudio ou número de imagens inválido para criar o vídeo.")
        return

    # Criar clipes de imagem
    clips = []
    for img_file in generated_image_paths:
        # MoviePy precisa de um caminho de arquivo válido para ImageSequenceClip
        # Se a imagem não foi gerada, precisamos de um fallback.
        if os.path.exists(img_file):
            # ImageSequenceClip espera uma lista de caminhos de imagem, mas para um único clipe de imagem
            # podemos criar um ImageClip e definir sua duração.
            clip = ImageSequenceClip([img_file], durations=[duration_per_image])
            clips.append(clip)
        else:
            print(f"Aviso: Imagem não encontrada em {img_file}. Usando clipe de cor como fallback.")
            clips.append(ColorClip(size=(1920, 1080), color=(0, 0, 0), duration=duration_per_image))

    # Concatenar os clipes de imagem
    video_clip = CompositeVideoClip(clips, size=(1920, 1080)) # Definir um tamanho padrão para o vídeo
    video_clip = video_clip.set_audio(audio_clip)
    video_clip = video_clip.set_duration(total_duration)

    # Garantir que o vídeo não seja mais longo que o áudio
    if video_clip.duration > audio_clip.duration:
        video_clip = video_clip.set_duration(audio_clip.duration)

    video_clip.write_videofile(output_video_path, fps=fps, codec="libx264")
    print(f"Vídeo gerado em: {output_video_path}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Gera um vídeo a partir de um arquivo de áudio e prompts de texto para geração de imagens.")
    parser.add_argument("audio_file", help="Caminho para o arquivo de áudio de entrada (ex: final_narration.wav).")
    parser.add_argument("text_prompts_file", help="Caminho para o arquivo JSON contendo os prompts de texto para as imagens.")
    parser.add_argument("--output_video_path", default="./video/output.mp4", help="Caminho para salvar o vídeo gerado.")
    parser.add_argument("--image_dir", default="./video/temp_images", help="Diretório para salvar as imagens geradas.")
    parser.add_argument("--fps", type=int, default=24, help="Frames por segundo do vídeo.")
    parser.add_argument("--aspect_ratio", type=str, default="16:9", help="Proporção do vídeo (ex: 16:9, 9:16, 1:1).")

    args = parser.parse_args()

    generate_video(args.audio_file, args.text_prompts_file, args.output_video_path, args.image_dir, args.fps, args.aspect_ratio)


